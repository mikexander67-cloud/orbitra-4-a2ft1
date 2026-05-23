(function(){
  document.addEventListener('DOMContentLoaded',function(){
    // Header scroll state
    var header=document.querySelector('.site-header');
    function onScroll(){
      if(!header)return;
      if(window.scrollY>20){header.classList.add('scrolled')}else{header.classList.remove('scrolled')}
    }
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click',function(e){
        var id=a.getAttribute('href');
        if(id.length<2)return;
        var el=document.querySelector(id);
        if(!el)return;
        e.preventDefault();
        var headerH=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'))||76;
        var stripH=document.querySelector('.section-strip')&&window.innerWidth>768?parseInt(getComputedStyle(document.documentElement).getPropertyValue('--strip-h'))||44:0;
        var top=el.getBoundingClientRect().top+window.scrollY-headerH-stripH-8;
        window.scrollTo({top:top,behavior:'smooth'});
        // close menu if open
        var menu=document.querySelector('.nav-menu.open,.nav-links.open');
        var toggle=document.querySelector('.nav-toggle');
        if(menu){menu.classList.remove('open');if(toggle)toggle.setAttribute('aria-expanded','false')}
      });
    });

    // Hamburger menu
    var toggle=document.querySelector('.nav-toggle');
    var menu=document.querySelector('.nav-menu')||document.querySelector('.nav-links');
    if(toggle&&menu){
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Toggle menu');
      function toggleMenu(){
        var open=menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded',open?'true':'false');
      }
      toggle.addEventListener('click',toggleMenu);
      toggle.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleMenu()}});
      document.addEventListener('click',function(e){
        if(!menu.classList.contains('open'))return;
        if(menu.contains(e.target)||toggle.contains(e.target))return;
        menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');
      });
    }

    // Intersection observer for reveals
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){en.target.classList.add('in-view');io.unobserve(en.target)}
        });
      },{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
      document.querySelectorAll('.reveal, .reveal-stagger').forEach(function(el){io.observe(el)});
    }else{
      document.querySelectorAll('.reveal, .reveal-stagger').forEach(function(el){el.classList.add('in-view')});
    }

    // Section strip active state
    var stripLinks=document.querySelectorAll('.section-strip a[href^="#"]');
    if(stripLinks.length&&'IntersectionObserver' in window){
      var sectionMap={};
      stripLinks.forEach(function(a){
        var id=a.getAttribute('href').slice(1);
        var sec=document.getElementById(id);
        if(sec)sectionMap[id]=a;
      });
      var stripIO=new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          var id=en.target.id;
          if(en.isIntersecting&&sectionMap[id]){
            stripLinks.forEach(function(l){l.classList.remove('active')});
            sectionMap[id].classList.add('active');
          }
        });
      },{rootMargin:'-30% 0px -60% 0px',threshold:0});
      Object.keys(sectionMap).forEach(function(id){var s=document.getElementById(id);if(s)stripIO.observe(s)});
    }
  });
})();
