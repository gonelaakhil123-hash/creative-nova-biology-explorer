// ======================================
// DOM ELEMENTS
// ======================================

const viewer = document.getElementById("viewer");
const loadingOverlay = document.getElementById("loadingOverlay");
const loadingText = document.getElementById("loadingText");
const loadingSubtext = document.getElementById("loadingSubtext");
const title = document.getElementById("model-title");
const heading = document.getElementById("viewer-heading");
const description = document.getElementById("model-description");
const facts = document.getElementById("model-facts");
const extra = document.getElementById("model-extra");
const search = document.getElementById("search");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const resetBtn = document.getElementById("resetBtn");
const viewerBox = document.querySelector(".viewer-box");
const infoPanel = document.querySelector(".info-panel");
const hotspot = document.querySelector(".hotspot");
const hotspotLabel = document.getElementById("hotspotLabel");
const noResults = document.getElementById("noResults");

// ======================================
// MOBILE TOUCH HANDLING
// ======================================

function disablePageScroll() {

    document.body.style.overflow = "hidden";

}

function enablePageScroll() {

    if (window.innerWidth <= 1024) {

        document.body.style.overflowY = "auto";
        document.body.style.overflowX = "hidden";

    } else {

        document.body.style.overflow = "hidden";

    }

}

viewer.addEventListener(
    "touchstart",
    disablePageScroll,
    { passive: true }
);

viewer.addEventListener(
    "touchend",
    enablePageScroll,
    { passive: true }
);

viewer.addEventListener(
    "touchcancel",
    enablePageScroll,
    { passive: true }
);

const defaultCameras = {};
let currentModel = "plant";

// ======================================
// MODEL DATABASE
// ======================================

const models = {

    plant:{

        file:"models/plant-cell.glb",

        title:"Plant Cell",

        description:"Plant cells are the basic structural and functional units of plants. They contain chloroplasts for photosynthesis, a rigid cell wall for support, and a large central vacuole for storage.",

        facts:[
            "Contains chloroplasts.",
            "Has a rigid cell wall.",
            "Large central vacuole stores water."
        
        ],
        extra: "Plants produce oxygen through photosynthesis, making life on Earth possible",
        
        hotspot: {
            label: "Nucleus",
            position: "0m 0.05m 0.02m"
        },
        hotspotInfo: {
            title: "Nucleus",
            description: "The nucleus is the control centre of the plant cell. It stores DNA and regulates all cellular activities.",
            facts: [
                "Contains genetic material (DNA).",
                "Controls cell division.",
                "Directs protein synthesis."
            ],
            extra: "Almost every plant cell contains one nucleus, which houses the organism's hereditary information."
        }
    },

    wbc:{

        file:"models/white-blood-cell.glb",

        title:"White Blood Cell",

        description:"White blood cells protect the human body against bacteria, viruses and other harmful microorganisms as part of the immune system.",

        facts:[
            "Part of the immune system.",
            "Produced mainly in bone marrow.",
            "Destroys harmful pathogens."
        ],
        extra: "A single white blood cell can identify and destroy invading bacteria and viruses to help protect your body",
        
        hotspot: {
            label: "Nucleus",
            position: "0m 0.04m 0m"
        },
        hotspotInfo: {
            title: "Nucleus",
            description: "The nucleus controls the activities of the white blood cell and contains the genetic material needed for its functions.",
            facts: [
                "Stores DNA.",
                "Regulates immune cell functions.",
                "Coordinates cell activity."
            ],
            extra: "White blood cells rely on their nucleus to produce proteins that help defend the body."
        }
    },

    neuron:{

        file:"models/neuron.glb",

        title:"Neuron",

        description:"Neurons are specialized cells that transmit electrical and chemical signals throughout the nervous system.",

        facts:[
            "Contains dendrites and an axon.",
            "Can transmit signals rapidly.",
            "Forms the brain, spinal cord and nerves."
        ],
        extra: "Some neurons can transmit electrical impulses at speeds of over 100 metres per second",

        hotspot: {
            label: "Axon",
            position: "0.08m 0m 0m"
        },
        hotspotInfo: {
            title: "Axon",
            description: "The axon carries electrical impulses away from the neuron's cell body to other neurons, muscles, or glands.",
            facts: [
                "Conducts nerve impulses.",
                "Can be covered by a myelin sheath.",
                "May extend over a metre in length."
            ],
            extra: "Some human axons are among the longest cells in the body."
        }

    },

    bacteria:{

        file:"models/bacteria-cell.glb",

        title:"Bacteria Cell",

        description:"Bacteria are microscopic single-celled organisms. Most are harmless or beneficial, while some can cause disease.",

        facts:[
            "They are prokaryotes.",
            "Reproduce by binary fission.",
            "Found almost everywhere on Earth."
        ],
        extra: "Only a small percentage of bacteria cause disease—most are essential for nutrient cycling, food production, and human digestion",

        hotspot: {
            label: "Flagellum",
            position: "0.06m -0.01m 0m"
        },
        hotspotInfo: {
            title: "Flagellum",
            description: "The flagellum is a whip-like structure that helps bacteria move through their environment.",
            facts: [
                "Used for locomotion.",
                "Can rotate to propel the cell forward.",
                "Some bacteria have multiple flagella."
            ],
            extra: "The flagellum is powered by a rotary motor that can spin at high speeds."
        }

    }

};

function updateInfoPanel(info){

    title.textContent = info.title;

    description.textContent = info.description;

    facts.innerHTML = "";

    info.facts.forEach(fact=>{

        const li=document.createElement("li");

        li.textContent=fact;

        facts.appendChild(li);

    });

    extra.textContent=info.extra;

}

// ======================================
// LOAD MODEL
// ======================================

function loadModel(modelName, element){

    const model = models[modelName];
    currentModel = modelName;

    if(!model) return;

    hotspot.classList.remove("active");
    
    hotspotLabel.textContent = model.hotspot.label;

    hotspot.dataset.position = model.hotspot.position;

    infoPanel.classList.add("updating");

    // Change 3D model

    loadingOverlay.classList.add("show");

    loadingText.textContent = `Loading ${model.title}...`;

    const loadingMessages = [
        "Preparing 3D Model",
        "Loading Biological Structures",
        "Rendering Interactive View",
        "Optimizing Visual Experience"
];

    loadingSubtext.textContent =
        loadingMessages[
            Math.floor(Math.random() * loadingMessages.length)
        ]; 

    viewer.classList.add("fade-out");

    setTimeout(() => {

         // Reset camera to its declared default before loading a new model
         viewer.cameraOrbit = "0deg 75deg auto";

    viewer.src = model.file;
    viewer.alt = model.title;

    }, 200);

    // Change headings
setTimeout(() => {

    heading.textContent = model.title;

    updateInfoPanel({

        title:model.title,

        description:model.description,

        facts:model.facts,

        extra:model.extra

    });

    infoPanel.classList.remove("updating");

},200);

    // Sidebar highlight
   document.querySelectorAll(".model-card").forEach(card=>{

   card.classList.remove("active");

   });

    if(element){

        element.classList.add("active");

    }


}
// ======================================
// SEARCH
// ======================================

search.addEventListener("input", function () {

    const value = this.value.toLowerCase().trim();

    let visibleCards = 0;

    document.querySelectorAll(".model-card").forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();

        if (
            title.includes(value) ||
            description.includes(value)
        ) {

            card.style.display = "";

            visibleCards++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.style.display = visibleCards === 0
        ? "block"
        : "none";

});

// ======================================
// FULLSCREEN
// ======================================

fullscreenBtn.addEventListener("click",()=>{

    if(!document.fullscreenElement){

        if (viewerBox.requestFullscreen) {
            viewerBox.requestFullscreen();
        } else if (viewerBox.webkitRequestFullscreen) {
            viewerBox.webkitRequestFullscreen();
}

    }

    else{

        document.exitFullscreen();

    }

});

// Handle fullscreen changes
document.addEventListener("fullscreenchange", () => {

    fullscreenBtn.textContent = document.fullscreenElement
        ? "⤡"
        : "⤢";

    setTimeout(() => {

        viewer.style.width = "100%";
        viewer.style.height = "100%";

    }, 150);

});

// ======================================
// MODEL LOADING
// ======================================

viewer.addEventListener("load", () => {

    loadingOverlay.classList.remove("show");

    viewer.classList.remove("fade-out");
    viewer.classList.add("fade-in");

    setTimeout(() => {

        viewer.classList.remove("fade-in");

    }, 300);

    defaultCameraOrbit = viewer.getCameraOrbit();
    defaultCameraTarget = viewer.cameraTarget;

});

// ======================================
// RESET CAMERA
// ======================================

resetBtn.addEventListener("click", () => {

    if (!defaultCameraOrbit) return;

    viewer.cameraOrbit = `${defaultCameraOrbit.theta}rad ${defaultCameraOrbit.phi}rad ${defaultCameraOrbit.radius}m`;

    viewer.cameraTarget = defaultCameraTarget;

});

hotspot.addEventListener("click",()=>{

    const info=models[currentModel].hotspotInfo;

    hotspot.classList.add("active");

    infoPanel.classList.add("updating");

    setTimeout(()=>{

        updateInfoPanel(info);

        infoPanel.classList.remove("updating");

    },180);

});

// ======================================
// WELCOME ANIMATION
// ======================================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.querySelector(".header").classList.add("show");

    }, 100);

    setTimeout(() => {

        document.querySelector(".sidebar").classList.add("show");

    }, 250);

    setTimeout(() => {

        document.querySelector(".viewer").classList.add("show");

    }, 450);

    setTimeout(() => {

        document.querySelector(".info-panel").classList.add("show");

    }, 650);

});