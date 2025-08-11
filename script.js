document.addEventListener('DOMContentLoaded', () => {
    const sliderTrack = document.querySelector('.slider-track') // Get the slider track
    const previous = document.getElementById('prevBtn')
    const next = document.getElementById('nextBtn')
    const dotContainer = document.querySelector('.dots-container')
    const slideCounter = document.querySelector('.slide-counter')
    const pause = document.getElementById('playPauseBtn')
    const reset = document.getElementById('resetBtn')
    const progressFillElement = document.getElementById('progressFill')
    
    let currentSlide = 0
    let totalSlides = 5;
    let allDots = []; // Store dots in an array
    let autoplayTimer = null;
    let isPlaying = true;
    let slideInterval = 3000;
    let progressIntervel = null;

    function createDot(){
        for(let i = 0; i < totalSlides; i++){
            const dot = document.createElement('div')
            dot.classList.add('dot')
            dotContainer.appendChild(dot)
            allDots.push(dot);

            if(i === 0){
                dot.classList.add('active')
            }
            dot.addEventListener('click', () => {
                updateSlider(i)
            })
           
        }
        
    }

   function updateSlider(newSlide){
    currentSlide = newSlide
    const translateX = -currentSlide * 20;
    sliderTrack.style.transform = `translatex(${translateX}%)`

    allDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide)
    })
   }
    

    function updateSlideCounter(){
        slideCounter.textContent = `${currentSlide + 1} / ${totalSlides}`
    }

    createDot()
    updateSlideCounter()

    // next button functionllity

    function nextSlide(){
       let nextSlide;
        if(currentSlide < totalSlides - 1){
            nextSlide = currentSlide + 1;
        } else {
            nextSlide = 0; // Loop back to first
        }
        updateSlider(nextSlide);

        updateSlideCounter()
    }

    next.addEventListener('click', () => {
        nextSlide()
    })

    // privious button

    function previousSlide(){
        let previousSlide;
        if(currentSlide >  0){
            previousSlide = currentSlide - 1
        }
        else{
            previousSlide = totalSlides - 1;
        }
        updateSlider(previousSlide)
        updateSlideCounter()
    }


    previous.addEventListener('click', () => {
       previousSlide()
    })




    //  pause functionallity 
    function startTimer(){
        if(autoplayTimer) return;
        autoplayTimer = setInterval(() => {
            nextSlide()
        }, 3000)
    }
    startTimer()

    function stopTimer(){
        if(autoplayTimer){
            clearInterval(autoplayTimer)
            autoplayTimer = null;
            progressIntervel = null;
        }
    }

    function progressFill(){
        let progress = 0;
        const increment = 100 / (slideInterval / 100)
        progressIntervel = setInterval(() => {
            progress += increment;
            progressFillElement.style.width = `${Math.min(progress, 100)}%`
        }, 100)
    }

    function toggle(){
        if(isPlaying){
            pause.innerHTML = '▶️ start';
            stopTimer()

        }else{
            pause.innerHTML = '⏸️ Pause';
            startTimer()
        }
        isPlaying = !isPlaying
    }

    pause.addEventListener('click', () => {
        toggle()
    })


    reset.addEventListener('click', () => {
        stopTimer()
        currentSlide = 0;
        updateSlider(0)
        updateSlideCounter()
        pause.innerHTML = '▶️ start';
        progressFill.style.width = '0%'

    })


})
