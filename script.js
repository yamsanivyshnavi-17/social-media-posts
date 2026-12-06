
const headingInput = document.getElementById("headingInput");
const descriptionInput = document.getElementById("descriptionInput");
const textColor = document.getElementById("textColor");
const bgColor = document.getElementById("bgColor");
const fontStyle = document.getElementById("fontStyle");

const previewHeading = document.getElementById("previewHeading");
const previewDescription = document.getElementById("previewDescription");
const designCanvas = document.getElementById("designCanvas");
const uploadedImage = document.getElementById("uploadedImage");

// Update live preview
function updateDesign() {
    previewHeading.textContent = headingInput.value;
    previewDescription.textContent = descriptionInput.value;

    designCanvas.style.backgroundColor = bgColor.value;
    designCanvas.style.color = textColor.value;

    previewHeading.style.fontFamily = fontStyle.value;
    previewDescription.style.fontFamily = fontStyle.value;
}

headingInput.addEventListener("input", updateDesign);
descriptionInput.addEventListener("input", updateDesign);
textColor.addEventListener("input", updateDesign);
bgColor.addEventListener("input", updateDesign);
fontStyle.addEventListener("change", updateDesign);

// Template selection
const templates = {
    fashion: {
        heading: "STYLE YOUR STORY",
        description: "Discover the latest fashion collection.",
        background: "#8d3c58",
        color: "#ffffff"
    },

    business: {
        heading: "MAKE IT HAPPEN",
        description: "Grow your business with creative ideas.",
        background: "#174b77",
        color: "#ffffff"
    },

    motivation: {
        heading: "DREAM BIG.",
        description: "Believe in yourself and keep moving forward.",
        background: "#e45b68",
        color: "#ffffff"
    },

    event: {
        heading: "CREATIVE FEST 2026",
        description: "Ideas meet innovation. Join us!",
        background: "#35236e",
        color: "#ffffff"
    }
};

function loadTemplate(name) {
    const template = templates[name];

    headingInput.value = template.heading;
    descriptionInput.value = template.description;
    bgColor.value = template.background;
    textColor.value = template.color;

    uploadedImage.src = "";
    uploadedImage.style.display = "none";

    updateDesign();

    document.getElementById("editor").scrollIntoView({
        behavior: "smooth"
    });
}

// Upload image
document.getElementById("imageUpload")
    .addEventListener("change", function(event) {

        const file = event.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function(e) {
            uploadedImage.onload = function() {
                uploadedImage.style.display = "block";
            };

            uploadedImage.src = e.target.result;
        };

        reader.readAsDataURL(file);
    });

// Reset editor
function resetDesign() {
    headingInput.value = "CREATE YOUR STORY";
    descriptionInput.value = "Make every moment creative.";

    bgColor.value = "#7657f6";
    textColor.value = "#ffffff";
    fontStyle.value = "Arial";

    uploadedImage.removeAttribute("src");
    uploadedImage.style.display = "none";

    document.getElementById("imageUpload").value = "";

    updateDesign();
}

// Download design as PNG
async function downloadPost() {
    const canvas = document.createElement("canvas");

    canvas.width = 1080;
    canvas.height = 1080;

    const ctx = canvas.getContext("2d");

    // Background
    ctx.fillStyle = bgColor.value;
    ctx.fillRect(0, 0, 1080, 1080);

    // Uploaded image
    if (uploadedImage.src && uploadedImage.complete &&
        uploadedImage.naturalWidth > 0) {

        const img = uploadedImage;

        const scale = Math.max(
            1080 / img.naturalWidth,
            1080 / img.naturalHeight
        );

        const width = img.naturalWidth * scale;
        const height = img.naturalHeight * scale;

        ctx.save();
        ctx.globalAlpha = 0.35;
        ctx.drawImage(
            img,
            (1080 - width) / 2,
            (1080 - height) / 2,
            width,
            height
        );
        ctx.restore();
    }

    // Text color and alignment
    ctx.fillStyle = textColor.value;
    ctx.textAlign = "center";

    // Brand name
    ctx.font = "bold 30px Arial";
    ctx.fillText("✦ DESIGN STUDIO", 540, 260);

    // Heading
    const font = fontStyle.value;
    const heading = headingInput.value.toUpperCase();

    ctx.font = `bold 95px "${font}"`;

    // Wrap long heading into multiple lines
    const words = heading.split(" ");
    const lines = [];
    let currentLine = "";

    for (const word of words) {
        const testLine = currentLine
            ? currentLine + " " + word
            : word;

        if (ctx.measureText(testLine).width > 950 && currentLine) {
            lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = testLine;
        }
    }

    if (currentLine) lines.push(currentLine);

    const lineHeight = 115;
    const startY = 500 - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((line, index) => {
        ctx.fillText(
            line,
            540,
            startY + index * lineHeight
        );
    });

    // Description
    ctx.font = `30px "${font}"`;

    const description = descriptionInput.value;
    const descriptionWords = description.split(" ");
    let descLine = "";
    let descY = startY + lines.length * lineHeight + 35;

    for (const word of descriptionWords) {
        const testLine = descLine
            ? descLine + " " + word
            : word;

        if (ctx.measureText(testLine).width > 900 && descLine) {
            ctx.fillText(descLine, 540, descY);
            descLine = word;
            descY += 45;
        } else {
            descLine = testLine;
        }
    }

    if (descLine) {
        ctx.fillText(descLine, 540, descY);
    }

    // Footer
    ctx.font = "24px Arial";
    ctx.fillText("@yourbrand", 540, 950);

    // Save PNG
    const link = document.createElement("a");
    link.download = "social-media-post.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}

// Initial preview
updateDesign();
