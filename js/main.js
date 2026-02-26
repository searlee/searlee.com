//Parallax Header
window.addEventListener('scroll', () => {
    let parent =  document.getElementsByClassName('header__parallax');
    let children = document.getElementsByClassName('header__parallax__layer');
    for(let i = 0; i < children.length -1; i++) {
        children[i].style.transform = 'translateY(-' + (window.pageYOffset * i / children.length) + 'px)';
    }
}, false)

window.onload = function() {
    var anchors = document.getElementsByClassName('navigation__link');
    var brokenlink = document.getElementsByClassName('strike');

    for(var i = 0; i < anchors.length; i++) {
        var anchor = anchors[i];
        anchor.onclick = function() {
            document.getElementById('navi-toggle').checked = false;
        }
    }

    for(var i = 0; i < brokenlink.length; i++) {
        var brokenlink = brokenlink[i];
        brokenlink.onclick = function() {
            alert('This link isn\'t working yet, please try again later');
            var brokenlink = document.getElementsByClassName('strike');

        }
    }

}