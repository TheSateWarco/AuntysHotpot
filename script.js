$(document).ready(async function () {
    // Initial visibility states
    $('.abt').show();
    $('.rules').hide();
    $('.menu').hide();
    $('.gallery').hide();
    
    // dropdown menu
        // based on location, pick menu
    const response = await fetch("./kapolei.json");

    console.log("Status:", response.status);
    console.log("URL:", response.url);

    const menu = await response.json();

        // Do something with "text"
    console.log(menu)
    
    // RENDER FUNCTIONS

        // render broth
    function renderProjectCard(broth) {
        Object.keys(broth).forEach((type) => {
            let container = $(`.${type}BrothContainer`);

            container.empty();
            container.append(`<h3>${type.charAt(0).toUpperCase() + type.slice(1)} Broths</h3>`);

            broth[type].forEach((item) => {
                container.append(`<p>${item}</p>`);
            });
        });
    }


    // Initialize all render functions

    //renderBrothBases();

    // EVENT HANDLERS

    //rules
    $('.rulesBtn').click(function () {
        $('.locations').hide();
        $('.rules').show();
        $('.menu').hide();
        $('.gallery').hide();
    });

    //About Me hover
    $('.locationsBtn').click(function () {
        $('.locations').show();
        $('.rules').hide();
        $('.menu').hide();
        $('.gallery').hide();
    });

    // button Menu
    $('.menuBtn').click(function () {
        renderProjectCard(menu.BrothBases)
        $('.locations').hide();
        $('.rules').hide();
        $('.menu').show();
        $('.gallery').hide();
    });
    // gallery 
    $('.galleryBtn').click(function () {
        $('.locations').hide();
        $('.rules').hide();
        $('.menu').hide();
        $('.gallery').show();
    });
});


async function loadJson(file) {
    
  try {
    const response = await fetch(file);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
    //console.log(data);
  } catch (error) {
    console.error('Failed to load JSON:', error);
  }
}

