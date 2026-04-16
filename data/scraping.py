import requests
from bs4 import BeautifulSoup
import time
import os
import json

if not os.path.exists('fotos_crocodilos'):
    os.makedirs('fotos_crocodilos')

base_url = "https://animaldiversity.org/accounts/Crocodylia/pictures/?start="
incremento = 15
max_fotos = 169
contador_global = 0

for start in range(0, max_fotos, incremento):
    url_atual = f"{base_url}{start}"
    response = requests.get(url_atual)
    soup = BeautifulSoup(response.text, 'html.parser')
    gallery_div = soup.find('div', class_='gallery')
    
    if gallery_div:
        imagens = gallery_div.find_all('img')
        titulos = gallery_div.find_all('p')
        
        for i, (img, p) in enumerate(zip(imagens, titulos), 1):
            if contador_global > max_fotos:
                break
                
            link_img = "https://animaldiversity.org"+img.get('src')
            url_img = f"https://animaldiversity.org{img.get('src')}{'\n'}"

            with open("all_url.txt", 'a+') as arquivo:
                conteúdo = arquivo.write(url_img)
                
            texto = f"{p.text}{"\n"}"
            with open("nomes_crocodilos.txt", 'a+') as arquivo:
                conteúdo = arquivo.write(texto)
                
            nome_arquivo = f"fotos_crocodilos/foto_{contador_global}.jpg"
            
            try:
                img_data = requests.get(link_img).content
                with open(nome_arquivo, 'wb') as f:
                    f.write(img_data)
                print(f"Salvo: {nome_arquivo}")
            except:
                print(f"Erro no link: {link_img}")
            
            contador_global += 1
    
    time.sleep(1)    

arrayTermos = [
    "Alligator_mississippiensis", 
    "Alligator_sinensis",
    "Caiman_crocodilus", 
    "Caiman_latirostris", 
    "Caiman_yacare", 
    "Crocodylus_acutus", 
    "Crocodylus_intermedius",
    "Crocodylus_johnsoni", 
    "Crocodylus_mindorensis", 
    "Crocodylus_moreletii",
    "Crocodylus_niloticus", 
    "Crocodylus_novaeguineae", 
    "Crocodylus_palustris",
    "Crocodylus_porosus", 
    "Crocodylus_rhombifer", 
    "Crocodylus_siamensis",
    "Osteolaemus_tetraspis", 
    "Paleosuchus_palpebrosus", 
    "Paleosuchus_trigonatus",
    "Gavialis_gangeticus", 
    "Mecistops_cataphractus", 
    "Melanosuchus_niger",
    "Tomistoma_schlegelii"
]


if not os.path.exists('dados_img'):
    os.makedirs('dados_img')
    
BASE_URL = "https://animaldiversity.org"

count = 0

for termo in arrayTermos:
    url_imgs = f"https://animaldiversity.org/accounts/{termo}/pictures/"
    response = requests.get(url_imgs)
    soup = BeautifulSoup(response.text, "html.parser")

    galeria = soup.find("div", class_="gallery")
    
    if not galeria:
        print(f"{termo}: galeria não encontrada")
        continue
        
    pasta = f"dados_img/{termo}"
    if not os.path.exists(pasta):
        os.makedirs(pasta)
    
    imgs = galeria.find_all("img")

    for i, img in enumerate(imgs):
        src = img.get("src")
        if src:
            src_completo = BASE_URL + src  
            img_response = requests.get(src_completo)
            
            with open(f"{pasta}/{termo}_{i}.jpg", "wb") as arquivo:
                arquivo.write(img_response.content)
            print(termo, src_completo)
            
            count += 1
            
url_dados = "https://animaldiversity.org/accounts/"

if not os.path.exists('dados'):
    os.makedirs('dados')

def limpar(texto):
    return " ".join(texto.split()).strip()

for termo in arrayTermos:
    url_atual = f"{url_dados}{termo}/"
    response = requests.get(url_atual)
    soup = BeautifulSoup(response.text, 'html.parser')
    article = soup.find("article")

    if not article:
        print(f"✗ {termo} — article não encontrado")
        continue

    glossary = article.find("div", class_="glossary-bank")
    if glossary:
        glossary.decompose()

    imagens = []
    sidebar = article.find("aside", class_="aside")
    if sidebar:
        for img in sidebar.find_all("img"):
            src = img.get("src", "")
            if src and "worldmap" not in src:  
                imagens.append(f"https://animaldiversity.org{src}")

    classificacao = []
    if sidebar:
        for row in sidebar.select("table tbody tr"):
            rank = row.find("span", class_="rank-label")
            nome = row.find(class_="taxon-link")
            if rank and nome:
                classificacao.append({
                    "rank": limpar(rank.get_text()),
                    "nome": limpar(nome.get_text())
                })

    autor_el = article.find("div", class_="byline")
    autor = limpar(autor_el.get_text()) if autor_el else None

    secoes = []
    for section in article.find_all("section", recursive=False):
        h2 = section.find("h2")
        if not h2:
            continue

        titulo = limpar(h2.get_text())

        if titulo.lower() in ("references", "additional links", "contributors"):
            continue

        paragrafos = []
        for p in section.find_all("p", recursive=True):
            texto = limpar(p.get_text())
            if texto and not (texto.startswith("(") and texto.endswith(")")):
                paragrafos.append(texto)

        keywords = []
        for ul in section.find_all("ul", class_="keywords"):
            grupo = None
            for li in ul.find_all("li", recursive=False):
                if "keywords-header" in li.get("class", []):
                    grupo = limpar(li.get_text())
                else:
                    a = li.find("a", class_="gloss-link")
                    span = li.find("span", recursive=False)
                    if a:
                        kw = limpar(a.get_text())
                    elif span:
                        kw = limpar(span.get_text())
                    else:
                        kw = limpar(li.get_text())

                    qualificadores = []
                    sub_ul = li.find("ul")
                    if sub_ul:
                        for sub_li in sub_ul.find_all("li", recursive=False):
                            q_a = sub_li.find("a", class_="gloss-link")
                            q = limpar(q_a.get_text() if q_a else sub_li.get_text())
                            if q:
                                qualificadores.append(q)

                    if kw:
                        entrada = {"grupo": grupo, "keyword": kw}
                        if qualificadores:
                            entrada["qualificadores"] = qualificadores
                        keywords.append(entrada)

        dados = []
        data_aside = section.find("aside", class_="data")
        if data_aside:
            for dl in data_aside.find_all("dl", class_="data-list"):
                for div in dl.find_all("div", recursive=False):
                    dt = div.find("dt")
                    dds = div.find_all("dd")
                    if dt:
                        titulo_dado = limpar(dt.get_text())

                        valores = [limpar(dd.get_text()) for dd in dds if limpar(dd.get_text())]
                        if titulo_dado and valores:
                            dados.append({
                                "titulo": titulo_dado,
                                "valores": valores  
                            })

        secoes.append({
            "titulo": titulo,
            "paragrafos": paragrafos,
            "keywords": keywords,
            "dados": dados
        })

    resultado = {
        "termo": termo,
        "imagens": imagens,
        "classificacao": classificacao,
        "autor": autor,
        "secoes": secoes
    }

    with open(f"dados/{termo}.json", "w", encoding="utf-8") as arquivo:
        json.dump(resultado, arquivo, ensure_ascii=False, indent=2)

    print(f"✓ {termo} — {len(secoes)} seções")
    time.sleep(1)
