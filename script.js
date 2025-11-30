function upDate(previewPic) {
    console.log("Event triggered: upDate");
    let display = document.getElementById("image");

    display.style.backgroundImage = "url('" + previewPic.src + "')";
    display.innerHTML = previewPic.alt;
}

function undo() {
    console.log("Event triggered: undo");
    let display = document.getElementById("image");

    display.style.backgroundImage = "url('')";
    display.innerHTML = "Hover over an image below to display here.";
}

function addTabIndex() {
    console.log("Event triggered: onload → addTabIndex");

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}
