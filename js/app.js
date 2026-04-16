"use strict"

const imageContent = document.querySelector('.cont_image');
const sideInfo = document.querySelector('.side_info');
const imageTitle = document.querySelector('.h1_title_image');
const pageIndicator = document.querySelector('.page_indicator_image');

function scrollTop(element) {
	element.scrollIntoView({ behavior: "smooth", block: "start" });
}

let prevBtn = document.querySelector('.prev_btn');
let nxtBtn = document.querySelector('.next_btn');

let prevChecker = true;
let nxtChecker = true;
let x = 0;
let y = 15;
let page = 1;

async function renderImages() {
    let photosArray = [];
    for(let j = 0; j <= 165; j++) {
        photosArray[j] = `foto_${j}.webp`;
    }
    
    const res = await fetch("data/croc_names.txt");
    const data = await res.text();
    let nameList = data.split('\n');
    
    const resPhotos = await fetch("data/url.txt");
    const dataPhot = await resPhotos.text();
    let photoList = dataPhot.split('\n');

    for(let i = x; i < y; i++) {
        if(i >= 1 && i <= 15 && prevChecker) {
            prevBtn.style.backgroundColor = '#ccccccff';
            prevBtn.style.color = '#495057';
            prevBtn.style.border = '1px solid #ccccccff';
            prevBtn.disabled = true;
            prevChecker = false;
        } else if(i >= 15) {
            prevBtn.disabled = false;
            prevBtn.style.backgroundColor = '#fff';
            prevBtn.style.color = '#495057';
            prevBtn.style.border = '1px solid #ced4da';
            prevChecker = true;
        } else if(i >= 151 && i <= 165 && nxtChecker) {
            nxtBtn.style.backgroundColor = '#ccccccff';
            nxtBtn.style.color = '#495057';
            nxtBtn.style.border = '1px solid #ccccccff';
            nxtBtn.disabled = true;
            nxtChecker = false;
        } else if(i >= 165) {
            nxtBtn.disabled = false;
            nxtBtn.style.backgroundColor = '#fff';
            nxtBtn.style.color = '#495057';
            nxtBtn.style.border = '1px solid #ced4da';
            nxtChecker = true;
        }

        const div = document.createElement('div');
        div.style.width = '200px';
        div.style.height = 'auto';
        div.style.backgroundColor = '#e9ecef';
        div.style.display = 'flex';
        div.style.justifyContent = 'center';
        div.style.alignItems = 'center';
        div.style.flexDirection = 'column';
        div.style.borderRadius = '12px';
        div.style.padding = '20px';
        div.style.gap = '10px';

        const img = document.createElement('img');
        img.style.width = 'auto';
        img.style.maxWidth = '165px';
        img.style.height = 'auto';
        img.src = `data/photos/${photosArray[i]}`;
        img.classList.add("foto-style"); 
        img.style.borderRadius = '12px'; 
        
        const p = document.createElement('p');
        p.style.color = 'black';
        p.style.fontSize = '15px';
        p.style.fontWeight = '600';
        p.style.textAlign = 'center';
        p.style.padding = '0px';
        p.style.margin = '0px';
        p.textContent = nameList[i];

        let parts = photoList[i].split('/');
        let nameParts = parts[5].split('_');
        let firstName = nameParts[0];
        let lastName = nameParts[1];

        const span = document.createElement("span");
        span.style.color = '#495057';
        span.style.fontSize = '15px';
        span.style.textAlign = 'center';
        span.style.fontStyle = 'italic';
        span.style.fontWeight = '400';
        span.style.padding = '0px';
        span.style.margin = '0px';
        span.textContent = firstName + " " + lastName;

        div.appendChild(img);
        div.appendChild(p);
        div.appendChild(span);
        imageContent.appendChild(div);
      
    }

    const fotoI = document.createElement('i');
    fotoI.classList.add("fa-regular");
    fotoI.classList.add("fa-images");
    fotoI.style.fontSize = '1.5rem';
    fotoI.style.marginRight = '10px';

    imageTitle.textContent = `Showing ${x}–${y} of 165 photos`;
    imageTitle.prepend(fotoI);
    
    scrollTop(imageTitle);
}

const searchResultContainer = document.querySelector('.search_res_container');
const searchResultTextContainer = document.querySelector('.search_res_text');
const searchResultImageContainer = document.querySelector('.search_res_image_container');
const searchResultImages = document.querySelector('.search_res_image');
const resultImage = document.querySelector('.res_image');
const resultTitle = document.querySelector('.search_res_title');
const resultSubtitle = document.querySelector('.search_res_subtitle');

async function renderImagesTerm(term) {
    searchResultImages.innerHTML = "";
  
    let resultInput = termChecker(term);
    
  	let j = 0;
  	const photos = await new Promise((resolve) => {
    	const photos = [];
    	function tentarProxima() {
      	const img = new Image();
      	let pastaBase = 'data/data_img';
      	img.src = `${pastaBase}/${resultInput}/${resultInput}_${j}.jpg`;
      	img.onload = () => {
        	photos.push(img.src);
        	j++;
        	tentarProxima();
      	};
      	img.onerror = () => resolve(photos); 
    	}
	
    	tentarProxima();
  	});
  
  	for(let i = 0; i < j; i++) {
        	const div = document.createElement('div');
        	div.style.width = '200px';
        	div.style.height = 'auto';
        	div.style.backgroundColor = '#e9ecef';
        	div.style.display = 'flex';
        	div.style.justifyContent = 'center';
        	div.style.alignItems = 'center';
        	div.style.flexDirection = 'column';
        	div.style.borderRadius = '12px';
        	div.style.padding = '20px';
        	div.style.gap = '10px';
	
        	const img = document.createElement('img');
        	img.style.width = 'auto';
        	img.style.maxWidth = '165px';
        	img.style.height = 'auto';
        	img.src = photos[i];
        	img.classList.add("foto-style"); 
        	img.style.borderRadius = '12px';
        	
        	let parts = resultInput.split("_");
        	let titulo = parts[0] + " " + parts[1];
	
        	const p = document.createElement('p');
        	p.style.color = 'black';
        	p.style.fontSize = '15px';
        	p.style.fontWeight = '500';
        	p.style.textAlign = 'center';
        	p.style.padding = '0px';
        	p.style.margin = '0px';
        	p.textContent = titulo;
	
        	div.appendChild(img);
        	div.appendChild(p);
        	searchResultImages.appendChild(div);
    	}
    	
    	scrollTop(searchResultImageContainer);
}

prevBtn.addEventListener('mouseenter', () => {
    if (!prevBtn.disabled) {
        prevBtn.style.backgroundColor = '#e1e3e6e5';
        prevBtn.style.color = '#212529';
        prevBtn.style.borderColor = '#adb5bd';
    }
});

prevBtn.addEventListener('mouseleave', () => {
    if (!prevBtn.disabled) {
        prevBtn.style.backgroundColor = '#fff';
        prevBtn.style.color = '#495057';
        prevBtn.style.borderColor = '#ced4da';
    }
});

document.addEventListener("click", (e) => {
    if(e.target.classList.contains("next_btn") && e.target.closest(".photos_container")) {
        x = y;
        y += 15;
        imageContent.innerHTML = '';
        page++;
        pageIndicator.textContent = page;
        renderImages();
    } else if(e.target.classList.contains("prev_btn") && e.target.closest(".photos_container")) {
        if(x < 0) {
            return;
        }
        y = y - 15;
        x = x - 15;
        imageContent.innerHTML = '';
        page--;
        pageIndicator.textContent = page;
        renderImages();
    }
});

const infoContainer = document.querySelector('.info_container');
const mainContainer = document.querySelector('.cont_container');
const photosContainer = document.querySelector('.photos_container');
const imageContainer = document.querySelector('.cont_image_container');

const infoWrapper = document.querySelector('.info_wrapper');

document.addEventListener("click", (e) => {
    if(e.target.classList.contains("images_btn") && e.target.closest(".info_container")) {
        infoContainer.classList.remove("d-flex");
        infoContainer.classList.add("d-none");
        photosContainer.classList.remove("d-none");
        photosContainer.classList.add("d-flex");
        
        sideInfo.classList.remove("d-flex");
        sideInfo.classList.add("d-none");

        renderImages();

    } else if(e.target.classList.contains("info_btn") && e.target.closest(".photos_container")) {
        infoContainer.classList.remove("d-none");
        infoContainer.classList.add("d-flex");
        photosContainer.classList.remove("d-flex");
        photosContainer.classList.add("d-none");
          
        sideInfo.classList.remove("d-none");
        sideInfo.classList.add("d-flex");
        
        setTimeout(() => scrollTop(infoContainer), 50);
   
    } else if(e.target.classList.contains("images_btn") && e.target.closest(".search_res_container")) {
        searchResultTextContainer.classList.remove("d-flex");
        searchResultTextContainer.classList.add("d-none");
        searchResultImageContainer.classList.remove("d-none");
        searchResultImageContainer.classList.add("d-flex"); 
        
        sideInfo.classList.remove("d-flex");
        sideInfo.classList.add("d-none");
        
        renderImagesTerm(inputValue);

    } else if(e.target.classList.contains("info_btn") && e.target.closest(".search_res_container")) {
        searchResultTextContainer.classList.remove("d-none");
        searchResultTextContainer.classList.add("d-flex");
        searchResultImageContainer.classList.remove("d-flex");
        searchResultImageContainer.classList.add("d-none");
        
        sideInfo.classList.remove("d-none");
        sideInfo.classList.add("d-flex");
        
        setTimeout(() => scrollTop(searchResultTextContainer), 50);

    }
});

function showErrorAlert(message) {
    Swal.fire({
        icon: "error",
        title: "We're sorry...",
        text: message,
        background: "#ffffff",
        color: "#1e1e2f",
        confirmButtonText: "Got it",
        customClass: {
            popup: "popup_sw",
            title: "title_sw",
            confirmButton: "btn_sw",
            text: "text_sw"
        }
    });
}

function termChecker(value) {
	const validTerms={
		"alligator mississippiensis":"Alligator_mississippiensis",
		"alligator_mississippiensis":"Alligator_mississippiensis",
		"american alligator":"Alligator_mississippiensis",
		"alligator sinensis":"Alligator_sinensis",
		"alligator_sinensis":"Alligator_sinensis",
		"chinese alligator":"Alligator_sinensis",
		"caiman crocodilus":"Caiman_crocodilus",
		"caiman_crocodilus":"Caiman_crocodilus",
		"spectacled caiman":"Caiman_crocodilus",
		"common caiman":"Caiman_crocodilus",
		"caiman latirostris":"Caiman_latirostris",
		"caiman_latirostris":"Caiman_latirostris",
		"broad snouted caiman":"Caiman_latirostris",
		"caiman yacare":"Caiman_yacare",
		"caiman_yacare":"Caiman_yacare",
		"yacare caiman":"Caiman_yacare",
		"paraguayan caiman":"Caiman_yacare",
		"crocodylus acutus":"Crocodylus_acutus",
		"crocodylus_acutus":"Crocodylus_acutus",
		"american crocodile":"Crocodylus_acutus",
		"crocodylus johnsoni":"Crocodylus_johnsoni",
		"crocodylus_johnsoni":"Crocodylus_johnsoni",
		"australian freshwater crocodile":"Crocodylus_johnsoni",
		"johnstons crocodile":"Crocodylus_johnsoni",
		"crocodylus mindorensis":"Crocodylus_mindorensis",
		"crocodylus_mindorensis":"Crocodylus_mindorensis",
		"philippine crocodile":"Crocodylus_mindorensis",
		"crocodylus moreletii":"Crocodylus_moreletii",
		"crocodylus_moreletii":"Crocodylus_moreletii",
		"morelets crocodile":"Crocodylus_moreletii",
		"crocodylus novaeguineae":"Crocodylus_novaeguineae",
		"crocodylus_novaeguineae":"Crocodylus_novaeguineae",
		"new guinea crocodile":"Crocodylus_novaeguineae",
		"crocodylus palustris":"Crocodylus_palustris",
		"crocodylus_palustris":"Crocodylus_palustris",
		"mugger crocodile":"Crocodylus_palustris",
		"marsh crocodile":"Crocodylus_palustris",
		"crocodylus porosus":"Crocodylus_porosus",
		"crocodylus_porosus":"Crocodylus_porosus",
		"saltwater crocodile":"Crocodylus_porosus",
		"estuarine crocodile":"Crocodylus_porosus",
		"crocodylus rhombifer":"Crocodylus_rhombifer",
		"crocodylus_rhombifer":"Crocodylus_rhombifer",
		"cuban crocodile":"Crocodylus_rhombifer",
		"african dwarf crocodile":"Osteolaemus_tetraspis",
		"paleosuchus palpebrosus":"Paleosuchus_palpebrosus",
		"paleosuchus_palpebrosus":"Paleosuchus_palpebrosus",
		"cuviers dwarf caiman":"Paleosuchus_palpebrosus",
		"paleosuchus trigonatus":"Paleosuchus_trigonatus",
		"paleosuchus_trigonatus":"Paleosuchus_trigonatus",
		"smooth fronted caiman":"Paleosuchus_trigonatus",
		"gavialis gangeticus":"Gavialis_gangeticus",
		"gavialis_gangeticus":"Gavialis_gangeticus",
		"gharial":"Gavialis_gangeticus",
		"mecistops cataphractus":"Mecistops_cataphractus",
		"mecistops_cataphractus":"Mecistops_cataphractus",
		"african slender snouted crocodile":"Mecistops_cataphractus",
		"melanosuchus niger":"Melanosuchus_niger",
		"melanosuchus_niger":"Melanosuchus_niger",
		"black caiman":"Melanosuchus_niger",
		"tomistoma schlegelii":"Tomistoma_schlegelii",
		"tomistoma_schlegelii":"Tomistoma_schlegelii",
		"false gharial":"Tomistoma_schlegelii"
	};
	
	let input = value.toLowerCase().trim().replace(/\s+/g," ");
    let resultInput = validTerms[input];
	return resultInput;
}

async function searchResponse(inputValue) {
   let resultInput = termChecker(inputValue);

    if(!resultInput) {
        showErrorAlert("Invalid species name. Please try again.");
        return;
    } else {
    	searchResultTextContainer.innerHTML = "";
		searchResultImages.innerHTML = "";
		resultImage.src = "";
		
		searchResultTextContainer.classList.remove("d-none");
    	searchResultTextContainer.classList.add("d-flex");
    	searchResultImageContainer.classList.remove("d-flex");
    	searchResultImageContainer.classList.add("d-none");
    }

    const res = await fetch(`data/data_t/${resultInput}.json`);

    if (!res.ok) {
        showErrorAlert("Error while fetching data.");
        return;
    }

    const data = await res.json();

    if(!data.secoes[0]) {
        showErrorAlert("For now, we don't have information about this species. Feel free to explore others.");
        return;
    }
    
    let tableC1 = '';
    let tableC2 = '';
    
    for(let i = 0; i < data.classificacao.length; i++) {
    	const dC = data.classificacao[i];
    	
    	tableC1 = document.querySelector(`.t1_${i}`);
    	tableC1.textContent = dC.rank;
    	
    	tableC2 = document.querySelector(`.t2_${i}`);
    	tableC2.textContent = dC.nome;
    }

    infoContainer.classList.remove("d-flex");
    infoContainer.classList.add("d-none");

    photosContainer.classList.remove("d-flex");
    photosContainer.classList.add("d-none");

    searchResultContainer.classList.remove("d-none");
    searchResultContainer.classList.add("d-flex");

    resultImage.src = data.imagens[0];
    let titleSplit = data.termo.split("_");
    let titleL = titleSplit[0] + " " + titleSplit[1];
    resultTitle.textContent = titleL;
    resultSubtitle.textContent = "Information about the species " + titleL;
    
    let isControl = false;

    for (let i = 0; i < data.secoes.length; i++) {
        const secao = data.secoes[i];

        const h1 = document.createElement('h1');
        h1.style.color = 'black';
        h1.style.fontSize = '1.5rem';
        h1.style.fontWeight = '900';
        h1.style.textAlign = 'left';
        h1.style.marginBottom = '15px';
        h1.style.textWrap = 'balance';
        h1.style.lineHeight = '1.25';
        h1.textContent = secao.titulo;
        searchResultTextContainer.appendChild(h1);

        if (secao.titulo === "Geographic Range" && data.imagens[1]) {
        	const imgGeo = document.querySelector('.image_geo');
            imgGeo.style.width = '100%';
            imgGeo.style.height = 'auto';
            imgGeo.src = data.imagens[1];
            imgGeo.classList.add("foto-style");
        }

        for (let j = 0; j < secao.paragrafos.length; j++) {
            const p = document.createElement('p');
            p.style.color = 'black';
            p.style.fontSize = '1rem';
            p.style.fontWeight = '400';
            p.style.textAlign = 'left';
            p.textContent = secao.paragrafos[j];
            searchResultTextContainer.appendChild(p);
        }
        
		const groupedKeywords = {};
		
		secao.keywords.forEach(item => {
    		if (!groupedKeywords[item.grupo]) {
        		groupedKeywords[item.grupo] = [];
    		}
    		groupedKeywords[item.grupo].push(item);
		});
		
		Object.entries(groupedKeywords).forEach(([groupName, itemsList]) => {
    		const keywordContainer = document.createElement('div');
    		keywordContainer.style.display = 'flex';
    		keywordContainer.style.alignItems = 'center';
    		keywordContainer.style.flexDirection = 'row';
    		keywordContainer.style.width = 'auto';
    		keywordContainer.style.height = 'auto';
    		keywordContainer.style.marginBottom = '25px';
    		keywordContainer.style.gap = '10px';
    		keywordContainer.style.wordWrap = 'break-word';
  			keywordContainer.style.overflowWrap = 'break-word';
  			keywordContainer.style.flexWrap = 'wrap';
		
    		const groupLabel = document.createElement('span');
    		groupLabel.style.color = 'black';
    		groupLabel.style.fontWeight = '600';
    		groupLabel.style.fontSize = '0.950rem';
    		groupLabel.style.whiteSpace = 'pre';
    		groupLabel.textContent = groupName + ": ";
		
    		keywordContainer.appendChild(groupLabel);
		
    		itemsList.forEach((key, i, iTotal) => {
        		const btn = document.createElement('a');
        		btn.style.fontWeight = '500';
        		btn.style.fontSize = '1rem';
        		btn.style.width = 'auto';
        		btn.style.height = 'auto';
        		btn.style.border = '2px solid #E3E3E3';
        		btn.style.padding = '3px 20px';
        		btn.style.borderRadius = '12px';
        		btn.style.display = 'inline-block';
        		btn.style.textDecoration = 'none';
        		btn.style.color = 'inherit';
        		btn.textContent = key.keyword;
        		
        		if(!isControl) {
        			btn.setAttribute('data-bs-toggle', 'modal');
					btn.setAttribute('data-bs-target', '#modalGeo');
					const geoModalTitle =  document.querySelector('.geoModalTitulo');
					geoModalTitle.textContent = key.keyword;
					isControl = true;
        		}
        		
        		keywordContainer.appendChild(btn);
        		
        		let textButton = "";
        		if (key.qualificadores && key.qualificadores.length > 0) {
        		
        			const btnText = document.createElement('a');
        			btnText.style.fontWeight = '500';
        			btnText.style.fontSize = '1rem';
        			btnText.style.width = 'auto';
        			btnText.style.height = 'auto';
        			btnText.style.border = '2px solid #E3E3E3';
        			btnText.style.padding = '3px 20px';
        			btnText.style.borderRadius = '12px';
        			btnText.style.display = 'inline-block';
        			btnText.style.textDecoration = 'none';
        			btnText.style.color = 'inherit';
        			btnText.style.minWidth = '0';
					btnText.style.overflowWrap = 'break-word';
					btnText.style.wordWrap = 'break-word';
        			
        			const spanP1 = document.createElement('span');
        			spanP1.textContent = '(';
        			
        			const spanP2 = document.createElement('span');
        			spanP2.textContent = ')';
        			
            		textButton = `${key.qualificadores.join(', ')}`;
            		
            		btnText.textContent = textButton;
            		keywordContainer.appendChild(spanP1);
        			keywordContainer.appendChild(btnText);
        			keywordContainer.appendChild(spanP2);
        		}
    		});
    		
    		searchResultTextContainer.appendChild(keywordContainer);
		});
		
        const divData = document.createElement('div');
        divData.style.backgroundColor = '#E9ECEF';
        divData.style.borderRadius = '12px';
        divData.style.padding = '1.3rem';
        divData.style.width = 'auto';
        divData.style.height = 'auto';
        divData.style.display = 'flex';
        divData.style.alignItems = 'start';
        divData.style.textAlign = 'left';
        divData.style.flexDirection = 'column';
        divData.style.marginBottom = '25px';
        divData.style.wordWrap = 'break-word';
  		divData.style.overflowWrap = 'break-word';
  		divData.style.flexWrap = 'wrap';

        for (let d = 0; d < secao.dados.length; d++) {
            const dado = secao.dados[d];
            
            const divD = document.createElement('div');
            divD.style.display = 'inline-block';
            divD.style.textAlign = 'left';
            divD.style.width = 'auto';
            divD.style.height = 'auto';
            divD.style.padding = '0.5rem 3rem 1rem 0';
            divD.style.wordWrap = 'break-word';
  			divD.style.overflowWrap = 'break-word';
  			divD.style.flexWrap = 'wrap';
            
            const dataSpan = document.createElement('span');
            dataSpan.style.color = '#145591';
            dataSpan.style.fontWeight = '600';
            dataSpan.style.fontSize = '0.950rem';
            dataSpan.textContent = dado.titulo;
            dataSpan.style.textAlign = 'left';
            
            const span = document.createElement('span');
            span.textContent = dado.valores;
            span.style.fontWeigth = '500';
            span.style.fontSize = '16px';
            span.style.textAlign = 'center';
            span.style.marginLeft = '10px';
            span.style.minWidth = '0';
			span.style.overflowWrap = 'break-word';
			span.style.wordWrap = 'break-word';
            
            const underline = document.createElement('div');
            underline.style.backgroundColor = '#d1d7dc';
            underline.style.height = '1px';
            underline.style.width = '100%';
            underline.style.margin = '10px 0';
            
            divD.appendChild(dataSpan);
            divD.appendChild(span);
            if(d >= 1) {
            	divData.appendChild(underline);
            }
            divData.appendChild(divD);
            searchResultTextContainer.appendChild(divData);
        }
    }
    
    const h1Ref = document.createElement('h1');
    h1Ref.style.color = 'black';
    h1Ref.style.fontSize = '1.5rem';
    h1Ref.style.fontWeight = '900';
    h1Ref.style.textAlign = 'left';
    h1Ref.style.marginBottom = '15px';
    h1Ref.style.textWrap = 'balance';
    h1Ref.style.lineHeight = '1.25';
    h1Ref.textContent = 'References';
    
    const divRef = document.createElement("div");
    divRef.style.display = 'flex';
    divRef.style.flexDirection = 'row';
    divRef.style.width = 'auto';
    divRef.style.height = 'auto';
    divRef.style.gap = '5px';
    
    const pRef = document.createElement('p');
    pRef.style.color = 'black';
    pRef.style.fontSize = '1rem';
    pRef.style.fontWeight = '400';
    pRef.textContent = 'Website Animal Diversity:';
    
    const btnRef = document.createElement('a');
    btnRef.style.display = 'flex';
    btnRef.style.width = 'auto'; 
    btnRef.style.height = 'auto';
    btnRef.style.textDecoration = 'none';
    btnRef.style.color = '#0d6efd';
    btnRef.style.fontSize = '1rem';
    btnRef.style.fontWeight = '400';
    btnRef.textContent = 'https://animaldiversity.org';
    btnRef.href = 'https://animaldiversity.org';
    btnRef.style.flexShrink = '0';
    
    divRef.appendChild(pRef);
    divRef.appendChild(btnRef);
    
    searchResultTextContainer.appendChild(h1Ref);
    searchResultTextContainer.appendChild(divRef);
    
    scrollTop(resultTitle);
    
}

const searchInput = document.querySelector('.search_input');
const searchBtn = document.querySelector('.search_btn');
let inputValue = '';

if(searchInput && searchBtn) {
    searchBtn.addEventListener("click", function() {
      if(!searchInput.value.trim()) return;
      inputValue = searchInput.value.trim();
      searchResponse(inputValue);
    });
}
