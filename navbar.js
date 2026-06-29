document.write(`
<style>
  #site-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #2A2421;
    padding: 14px 32px;
    margin: -12px -24px 24px -24px;
    font-family: 'Inter', 'Segoe UI', Roboto, sans-serif;
  }
  #site-nav .nav-logo {
    color: #F4EFEA;
    font-weight: 700;
    font-size: 18px;
    text-decoration: none;
  }
  #site-nav .nav-links {
    display: flex;
    gap: 28px;
    
  }
  #site-nav .nav-links a {
    color: #F4EFEA;
    text-decoration: none;
    font-size: 15px;
    font-weight: 500;
    padding: 6px 4px;
    border-bottom: 2px solid transparent;
    transition: border-color 0.15s ease;
  }
  #site-nav .nav-links a:hover {
    border-bottom: 2px solid #E8C5C8;
  }
  
  @media (max-width: 680px) { 
    .nav-links {
     background-color: #2A2421;
     height: 100vh;
     width: 100%;
     max-width: 450px;
     position: fixed;
     top: 0;
     right: -450px;
     flex-direction: column;
     justify-content: center;
     align-items: center;
     text-align: center;
     font-size: 3rem;
     transition: 0.3s ease;
    }
    .nav-links.active {
       right: 0;
    }
    nav > .ham-menu {
       padding: 5px;
       display: flex;
       background-color: #2A2421;
    }
    .ham-menu {
      height: 25px;
      width: 50px;
      margin-left: auto;
      position: relative;
    }
    .ham-menu span {
       height: 5px;
       width: 50%;
       background-color: #E8C5C8;
       border-radius: 25px;
       position: absolute;
       top: 50%;
       left: 50%;
       transform: translate(-50%, -50%);
       transition: 0.3s ease;
    }
    .ham-menu span:nth-child(1) {
       top: 25%;
    }
    .ham-menu span:nth-child(3) {
       top: 75%;
    }
    .ham-menu.active span:nth-child(1) {
       top:50%;
       transform: translate( -50%, -50%) rotate(45deg);
    }
    .ham-menu.active span:nth-child(2) {
       opacity: 0;
    }
    .ham-menu.active span:nth-child(3) {
       top: 50%;
       transform:  translate( -50%, -50%) rotate(-45deg);
    }
}
</style>

<nav id="site-nav">
  <a class="nav-logo" href="./index.html">Unimatcher</a>
  <div class="nav-links">
    <a href="./index.html">Home</a>
    <a href="./private.html">Private Universities</a>
    <a href="./state.html">State Universities</a>
    <a href="./contacts.html">Contacts</a>
    <a href="./feedback.html">Feedback</a>
  </div>
  <div class="ham-menu">
   <span></span>
   <span></span>
   <span></span>
  </div>
</nav>
<script>
     const hamMenu = document.querySelector('.ham-menu');
     const navLinks = document.querySelector('.nav-links');
     hamMenu.addEventListener('click', () => {
       hamMenu.classList.toggle('active');
       navLinks.classList.toggle('active');
    })
</script>
`);