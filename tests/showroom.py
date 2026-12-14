import shutil
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse, unquote

pw = sync_playwright().start()
browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
context = browser.new_context(
    viewport={"width": 1350, "height": 900}, reduced_motion="reduce"
)
page = context.new_page()
errors = []


def intercept(r):
    u = urlparse(r.request.url)
    p = Path("dist") / unquote(u.path.lstrip("/"))
    if p.is_dir():
        p = p / "index.html"
    if p.is_file() and u.hostname == "test.local":
        r.fulfill(path=p)
    else:
        errors.append(u.path)
        r.abort()


page.route("**/*", intercept)
page.on("pageerror", lambda e: errors.append(str(e)))
page.set_default_timeout(5000)


def go(s):
    page.goto("https://test.local/modelos/" + s + "/")


def click(s):
    page.get_by_role("button", name=s, exact=True).click()


page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
paths = sorted(Path("dist").rglob("index.html"))
for path in paths:
    url = "https://test.local/" + path.parent.relative_to("dist").as_posix().strip(".")
    url = url.rstrip("/") + "/"
    page.goto(url)
    page.reload()
    for link in page.locator("a[href]").evaluate_all("(links)=>links.map(a=>a.href)"):
        u = urlparse(link)
        if u.hostname == "test.local":
            target = Path("dist") / u.path.lstrip("/") / "index.html"
            assert target.is_file(), (url, link)
            if u.fragment:
                assert 'id="' + u.fragment + '"' in target.read_text(), (url, link)
    if "/modelos/" in url:
        demo = not url.endswith("/modelos/")
        assert (
            bool(page.locator('meta[name="robots"][content*=noindex]').count()) == demo
        ), url
        if demo:
            assert not page.locator('script[type="application/ld+json"]').count()
        else:
            assert page.locator('meta[property="og:image"]').count()
    for width in (320, 390, 768, 1100, 1440):
        page.set_viewport_size({"width": width, "height": 800})
        assert page.evaluate(
            "document.documentElement.scrollWidth<=window.innerWidth"
        ), (url, width)
print(len(paths), "routes, links, reload, viewport and metadata OK")
sitemap = Path("dist/sitemap-0.xml").read_text()
assert (
    "/modelos/<" in sitemap
    and "/modelos/alvora" not in sitemap
    and "/modelos/auren" not in sitemap
)
for brand in ("alvora", "auren"):
    page.set_viewport_size({"width": 360, "height": 740})
    go(brand)
    click("Menu")
    assert page.locator("nav").is_visible()
    page.keyboard.press("Escape")
    assert not page.locator("nav").is_visible()
    go(brand + "/contato")
    sent = []

    def record(r):
        sent.append(r.url)

    page.on("request", record)
    form = page.locator("form")
    form.locator("button").click()
    assert form.locator(":invalid").count() > 0
    for field in form.locator("input,textarea").all():
        field.fill(
            {"email": "teste@loja.example", "tel": "00000000000", "number": "50"}.get(
                field.get_attribute("type"), "Exemplo fictício"
            )
        )
    for field in form.locator("select").all():
        field.select_option(index=1)
    form.locator("button").click()
    page.get_by_text("Recebimento simulado", exact=False).first.wait_for()
    assert not sent and page.evaluate("localStorage.length+sessionStorage.length") == 0
    assert not form.locator("[name]").count()
    page.remove_listener("request", record)
    off = browser.new_page(java_script_enabled=False)
    off.route("**/*", intercept)
    off.goto(page.url)
    assert off.locator("form button").is_disabled()
    off.close()
    print(brand, "menu and local form OK")
go("alvora/blog")
page.fill("[type=search]", "CAIXA")
assert page.locator("[data-category]:visible").count() == 1
page.fill("[type=search]", "")
page.select_option("select", "MEI")
assert page.locator("[data-category]:visible").count() == 2
go("auren/projetos")
page.select_option("select", "Reformas")
assert page.locator("[data-category]:visible").count() == 1
go("alvora/painel")
page.set_viewport_size({"width": 1366, "height": 900})
for button in page.locator("#tools button").all():
    button.click()
    assert page.locator("#workspace h2").inner_text() == button.inner_text()
click("Artigos")
click("Criar artigo")
page.get_by_label("Título", exact=True).fill("Artigo <em>fictício</em>")
page.get_by_label("Descrição").fill("Texto")
page.get_by_label("Conteúdo", exact=True).fill("Corpo")
for step in (
    "Aguardando revisão",
    "Em revisão",
    "Ajustes solicitados",
    "Aprovado",
    "Agendado",
    "Publicado",
):
    page.get_by_label("Mover para").select_option(step)
    click("Aplicar etapa")
    assert step in page.locator("#status").inner_text()
click("Visualizar prévia")
page.frame_locator("iframe").get_by_text(
    "Artigo <em>fictício</em>", exact=True
).first.wait_for()
click("Fechar")
second = page.context.new_page()
second.route("**/*", intercept)
second.goto(page.url)
second.locator("#tools button").first.wait_for()
assert second.locator(".metric strong").nth(1).inner_text() == "6"
second.close()
page.select_option("#profile", "Comercial")
assert not page.locator("#tools").get_by_text("Artigos").count()
page.locator("#tools").get_by_text("Comercial").click()
click("Kanban")
assert page.locator(".board article").count() == 8
page.get_by_label("Buscar empresa").fill("Orvalho")
assert page.locator(".board article").count() == 1
page.locator(".board select").first.select_option("Convertido")
assert "Convertido" in page.locator("details p").text_content()
click("Restaurar demonstração")
page.wait_for_selector(".metric")
assert page.locator(".metric strong").nth(1).inner_text() == "6"
go("auren/painel")
click("Cadastrar projeto")
page.get_by_label("Nome do projeto").fill("Casa Exemplo")
page.get_by_label("Descrição").fill("Projeto fictício")
click("Adicionar imagem")
page.get_by_text("Tornar capa").last.click()
click("Visualizar prévia")
frame = page.frame_locator("iframe")
frame.get_by_text("Casa Exemplo", exact=True).first.wait_for()
assert frame.locator("figure").count() == 3
page.keyboard.press("Escape")
click("Orçamentos")
page.locator("article select").first.select_option("Aceito")
click("Banner")
click("Escritório")
click("Categorias")
click("Restaurar demonstração")
page.wait_for_selector("article")
assert page.locator("article").count() == 6
browser.close()
pw.stop()
assert not errors, errors
print("Editors, CRM, filters, permissions, preview and reset OK")
