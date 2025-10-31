const deskPop = document.getElementById('popup-hidden');
const mobilePop = document.getElementById('pop2-hidden');
const mPopChild = document.getElementById('popup2-hidden');
const profile = document.getElementById('profile');
const icon1 = document.getElementById('icon1');
const widthQ = 1024

function classExchanger(a, b, c){
    a.classList.replace(b, c);
};

icon1.addEventListener('mouseover', function() {
    if (window.innerWidth > widthQ) {
        console.log("I've been hovered over :)");
        classExchanger(deskPop, "popup-hidden", "popup");
        } else {
            classExchanger(profile, 'profile', 'profile-hidden');
            classExchanger(mobilePop, 'pop2-hidden', 'pop2');
            classExchanger(mPopChild, 'popup2-hidden', 'popup2')
            console.log("I've been hovered over :)")
        }
    });

icon1.addEventListener('mouseout', function() {
    if (window.innerWidth > widthQ) {
        console.log("I've been hovered over no more :(");
        classExchanger(deskPop, "popup", "popup-hidden");
        } else {
            classExchanger(profile, 'profile-hidden', 'profile');
            classExchanger(mobilePop, 'pop2', 'pop2-hidden');
            classExchanger(mPopChild, 'popup2', 'popup2-hidden')
            console.log("I've been hovered over no more :(")
        }
    });

