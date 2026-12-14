$(document).ready(async function () {
    // Initial visibility states
    $('.abt').show();
    $('.rules').hide();
    $('.menu').hide();
    $('.gallery').hide();

    // dropdown menu
        // based on location, pick menu
    const menu = await loadJson("./text.json");
        // Do something with "text"
    console.log(menu)
    
    // RENDER FUNCTIONS

    //     // render broth
    // broth = menu.BrothBases
    // function renderProjectCard(broth, index) {
    //     // Image container
    //     let beefBrothContainer = $('.beefBrothContainer');
    //     beefBrothContainer.empty();

    //     BrothBases.beef.forEach((beef, beefIndex) => {
    //         beefBrothContainer.append(beef);
    //     });


    // Initialize all render functions

    //renderBrothBases();

    // EVENT HANDLERS

    //rules
    $('.rulesBtn').click(function () {
        $('.abt').hide();
        $('.rules').show();
        $('.menu').hide();
        $('.gallery').hide();
    });

    //About Me hover
    $('.about').click(function () {
        $('.abt').show();
        $('.rules').hide();
        $('.menu').hide();
        $('.gallery').hide();
    });

    // button Menu
    $('.menuBtn').click(function () {
        //renderProjectCard()
        $('.abt').hide();
        $('.rules').hide();
        $('.menu').show();
        $('.gallery').hide();
    });
    // gallery 
    $('.galleryBtn').click(function () {
        $('.abt').hide();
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

