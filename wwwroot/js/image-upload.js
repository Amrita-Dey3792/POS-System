// js/image-upload.js

document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('image-input');
    const previewContainer = document.getElementById('image-preview-container');
    const previewDiv = document.getElementById('image-preview');
    const uploadContent = document.getElementById('upload-content');
    const removeBtn = document.getElementById('remove-image');

    if (!fileInput || !previewContainer) return;

    // File selected via input
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            previewDiv.style.backgroundImage = `url(${event.target.result})`;
            previewDiv.classList.remove('hidden');
            uploadContent.classList.add('hidden');
            removeBtn.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    });

    // Click anywhere on container → open file picker (except remove button)
    previewContainer.addEventListener('click', (e) => {
        if (e.target.closest('#remove-image')) return;
        fileInput.click();
    });

    // Remove selected image
    removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.value = '';
        previewDiv.style.backgroundImage = '';
        previewDiv.classList.add('hidden');
        uploadContent.classList.remove('hidden');
        removeBtn.classList.add('hidden');
    });

    // Drag & Drop support
    const highlight = () => {
        previewContainer.classList.add('border-primary', 'bg-primary/5');
    };

    const unhighlight = () => {
        previewContainer.classList.remove('border-primary', 'bg-primary/5');
    };

    ['dragenter', 'dragover'].forEach(evt => {
        previewContainer.addEventListener(evt, (e) => {
            e.preventDefault();
            e.stopPropagation();
            highlight();
        });
    });

    ['dragleave', 'drop'].forEach(evt => {
        previewContainer.addEventListener(evt, (e) => {
            e.preventDefault();
            e.stopPropagation();
            unhighlight();
        });
    });

    previewContainer.addEventListener('drop', (e) => {
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const dt = new DataTransfer();
            dt.items.add(file);
            fileInput.files = dt.files;
            fileInput.dispatchEvent(new Event('change'));
        }
    });
});

console.log('Image upload script loaded');