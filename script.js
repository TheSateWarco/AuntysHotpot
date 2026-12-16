

let locationInfo;
let menu;
$(document).ready(function () {
    
    // Initial visibility states
    if (locationInfo) renderLocationInfoCards(locationInfo);
    $('.rules').show();
    $('.locations').hide();
    $('.menu').hide();
    $('.gallery').hide();
    loadMenu("./jsonFiles/Kapolei.json");
    loadLocationInfo("./jsonFiles/LocationInfo.json");

    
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

    // render broth
    function renderLocationInfoCards(info) {
        let container = $('.locations');
        container.empty();
        Object.keys(info).forEach((type) => {
            let location = info[type]
            let place = location.place;
            let imageOfMap = `<img src="media/map/${location.image}" 
                                    alt="${location.imageAlt || ''}" 
                                    style="width: 400px; height: 250px;">`;

            let address = `${location.address[0]}<br>${location.address[1]}<br>${location.address[2]}`;

            let contact = location.contact;
            let hours = location.hours
            let priceTime = [location.prices.weekday.time,location.prices.weekend.time]
            let kidPriceWeekday = [location.prices.weekday.kidPrice[0], location.prices.weekday.kidPrice[1]]

            let adultPriceWeekday = [location.prices.weekday.adultPrice[0], location.prices.weekday.adultPrice[1]]

            let kidPriceWeekend = [location.prices.weekend.kidPrice[0], location.prices.weekend.kidPrice[1]]

            let adultPriceWeekend = [location.prices.weekend.adultPrice[0], location.prices.weekend.adultPrice[1]]


            
            const projectDiv = $(`
                <section class="textBlock">
                    <h2>${place}</h2>
                    <p>${imageOfMap}</p>
                    <p>${address}</p>
                    <p>Contact: ${contact}</p>
                    <p>${hours}</p>
                    <h3>Prices:</h3>
                    <section class="prices">

                        <section class="weekday price">
                            <b>Weekday (Mon - Fri)</b>
                                <p>Lunch (Open - ${priceTime[0]}pm)
                                <br> - Kid ${kidPriceWeekday[0]}
                                <br> - Adult ${adultPriceWeekday[0]}
                                <br><br>Dinner (${priceTime[0]}pm - Close)
                                <br> - Kid Kid ${kidPriceWeekday[1]}
                                <br> - Adult ${adultPriceWeekday[1]}
                        </section>
                        <section class="weekend price">
                            <b>Weekend (Sat - Sun)</b>
                                <p>All Day Dinner Price
                                <br>- Kid ${kidPriceWeekend[0]}
                                <br>- Adult ${adultPriceWeekend[0]}</p>
                        </section>
                    </section>
                </section>`
                );
            container.append(projectDiv);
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
        if (locationInfo) renderLocationInfoCards(locationInfo);
        $('.locations').show();
        $('.rules').hide();
        $('.menu').hide();
        $('.gallery').hide();
    });

    // button Menu
    $('.menuBtn').click(function () {
        if (menu) renderProjectCard(menu.BrothBases);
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
async function loadMenu(filename) {
    menu = await loadJson(filename);
    if (!menu) return;
}

async function loadLocationInfo(filename) {
    locationInfo = await loadJson(filename);
    if (!locationInfo) return;
    console.log(locationInfo)
}