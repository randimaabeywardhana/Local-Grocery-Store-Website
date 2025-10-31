// Main JavaScript file
document.addEventListener('DOMContentLoaded', function() {
    console.log('Document ready!');
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    const sidebar = document.querySelector('.sidebar');
    const navMenu = document.querySelector('.nav-menu');
    
    if (sidebar && navMenu) {
        sidebar.insertBefore(mobileMenuBtn, navMenu);
        
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('show');
        });
    }
    
    // Image Slider
    startSlider();
});

// Variables for slider
let currentSlide = 0;
let slideInterval;

// Start the automatic slider
function startSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        // Start automatic slideshow
        slideInterval = setInterval(nextSlide, 5000);
    }
}

// Move to the next slide
function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Move to the previous slide
function prevSlide() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    
    // Reset the timer when manually changing slides
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
}

// Form Validation for Registration Page
function validateForm() {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const addressInput = document.getElementById('address');
    
    let isValid = true;
    
    // Reset error messages
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => element.remove());
    
    // Validate Name
    if (nameInput && nameInput.value.trim() === '') {
        displayError(nameInput, 'Name is required');
        isValid = false;
    }
    
    // Validate Email
    if (emailInput) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value)) {
            displayError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }
    }
    
    // Validate Phone
    if (phoneInput) {
        const phonePattern = /^\d{10}$/;
        if (!phonePattern.test(phoneInput.value.replace(/\D/g, ''))) {
            displayError(phoneInput, 'Please enter a valid 10-digit phone number');
            isValid = false;
        }
    }
    
    // Validate Address
    if (addressInput && addressInput.value.trim() === '') {
        displayError(addressInput, 'Address is required');
        isValid = false;
    }
    
    return isValid;
}

// Display error message for form validation
function displayError(inputElement, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = 'red';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '5px';
    errorDiv.textContent = message;
    
    inputElement.parentNode.appendChild(errorDiv);
    inputElement.style.borderColor = 'red';
}

// Success message after form submission
function showSuccessMessage(formId, message) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    // Hide the form
    form.style.display = 'none';
    
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.backgroundColor = '#d4edda';
    successDiv.style.color = '#155724';
    successDiv.style.padding = '20px';
    successDiv.style.borderRadius = '8px';
    successDiv.style.marginTop = '20px';
    successDiv.style.textAlign = 'center';
    
    const heading = document.createElement('h2');
    heading.textContent = 'Success!';
    
    const paragraph = document.createElement('p');
    paragraph.textContent = message;
    
    successDiv.appendChild(heading);
    successDiv.appendChild(paragraph);
    
    // Add success message after the form
    form.parentNode.insertBefore(successDiv, form.nextSibling);
}