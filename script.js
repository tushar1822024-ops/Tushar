document.addEventListener('DOMContentLoaded', () => {
    const baseColorInput = document.getElementById('base-color');
    const baseColorHexInput = document.getElementById('base-color-hex');
    const harmonyRuleSelect = document.getElementById('harmony-rule');
    const paletteContainer = document.querySelector('.palette');
    const randomColorBtn = document.getElementById('random-color-btn');

    function generatePalette() {
        const baseColor = tinycolor(baseColorInput.value);
        const harmonyRule = harmonyRuleSelect.value;
        let colors;

        switch (harmonyRule) {
            case 'analogous':
                colors = baseColor.analogous();
                break;
            case 'monochromatic':
                colors = baseColor.monochromatic();
                break;
            case 'split-complementary':
                colors = baseColor.splitcomplement();
                break;
            case 'triadic':
                colors = baseColor.triad();
                break;
            case 'tetradic':
                colors = baseColor.tetrad();
                break;
            case 'complementary':
            default:
                colors = [baseColor, baseColor.complement()];
        }

        updateUI(colors.map(c => c.toHexString()));
    }

    function updateUI(colors) {
        paletteContainer.innerHTML = '';
        colors.forEach(color => {
            const swatch = document.createElement('div');
            swatch.classList.add('color-swatch');
            swatch.style.backgroundColor = color;

            const colorInfo = document.createElement('div');
            const tinyColorObj = tinycolor(color);
            const rgb = tinyColorObj.toRgbString();
            const hsl = tinyColorObj.toHslString();
            colorInfo.innerHTML = `
                <strong>${color.toUpperCase()}</strong><br>
                ${rgb}<br>
                ${hsl}
            `;
            swatch.appendChild(colorInfo);
            paletteContainer.appendChild(swatch);
        });
    }

    baseColorInput.addEventListener('input', () => {
        baseColorHexInput.value = baseColorInput.value;
        generatePalette();
    });

    baseColorHexInput.addEventListener('input', () => {
        try {
            baseColorInput.value = baseColorHexInput.value;
            generatePalette();
        } catch (e) {
            // Ignore invalid hex code for now
        }
    });

    harmonyRuleSelect.addEventListener('change', generatePalette);

    randomColorBtn.addEventListener('click', () => {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
        baseColorInput.value = randomColor;
        baseColorHexInput.value = randomColor;
        generatePalette();
    });

    // Initial palette generation
    generatePalette();
});
