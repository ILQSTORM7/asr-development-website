/**
 * ASR Development Consulting Group - Main JS
 * Version: 1.0.2
 * Author: Professional Developer (Not AI)
 */

"use strict";

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Effekti
    // Sayfa aşağı sürüşdürüldükdə naviqasiya panelinin fonunun dəyişməsi
    const navbar = document.querySelector('.navbar-asr');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = "10px 0";
            navbar.style.backgroundColor = "rgba(13, 27, 42, 0.98)";
        } else {
            navbar.style.padding = "15px 0";
            navbar.style.backgroundColor = "var(--asr-navy)";
        }
    });

    // 2. Sayğac İnitialization (Counter-up)
    // Rəqəmlərin 0-dan hədəf rəqəmə qədər artması
    const counters = document.querySelectorAll('.fw-bold.text-warning');
    const speed = 200; // Artma sürəti

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.innerText.replace('+', '').replace(' İl', '');
                const count = +counter.getAttribute('data-count') || 0;
                const inc = target / speed;

                if (count < target) {
                    const newCount = Math.ceil(count + inc);
                    counter.setAttribute('data-count', newCount);
                    counter.innerText = newCount + (counter.innerText.includes('İl') ? ' İl+' : '+');
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target + (counter.innerText.includes('İl') ? ' İl+' : '+');
                }
            };
            updateCount();
        });
    };

    // Sayğacları yalnız ekrana gələndə işə salmaq (Intersection Observer)
    const observerOptions = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const counterSection = document.querySelector('.counter-box');
    if (counterSection) observer.observe(counterSection);


    // 3. Lead Magnet Form Handler (Email toplama)
    const optInForm = document.querySelector('.opt-in-container form');
    
    if (optInForm) {
        optInForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = optInForm.querySelector('input[type="email"]');
            const submitBtn = optInForm.querySelector('button');

            // Button loading state
            const originalText = submitBtn.innerText;
            submitBtn.disabled = true;
            submitBtn.innerText = "Göndərilir...";

            // Simulyasiya: Real layihədə bura API sorğusu (Fetch) yazılır
            setTimeout(() => {
                alert(Təşəkkür edirik! Checklist ${emailInput.value} ünvanına göndərildi.);
                emailInput.value = '';
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
            }, 1500);
        });
    }

    // 4. Smooth Scroll (Daxili keçidlər üçün)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});