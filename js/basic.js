/* ===============================
 MODAL STUFF
================================= */
document.addEventListener('DOMContentLoaded', () => {
  const helpBtn = document.getElementById('helpBtn');
  const dropdown = helpBtn?.parentElement;
  const dropdownMenu = document.getElementById('dropdownMenu');
  const modal = document.getElementById('modal1');
  const modal2 = document.getElementById('modal2');
  const closeModal = document.getElementById('closeModal');
  const closeModal2 = document.getElementById('closeModal2');
  const closeModal2Bottom = document.getElementById('closeModal2Bottom');
  const openModal2Btn = document.getElementById('openModal2Btn');
  const floatingBackToTop = document.getElementById('floatingBackToTop');

  // ================================== BACK TO TOP ==================================
  const showBackToTop = () => {
    if (floatingBackToTop) {
      floatingBackToTop.classList.add('visible');
    }
  };

  const hideBackToTop = () => {
    if (floatingBackToTop) {
      floatingBackToTop.classList.remove('visible');
    }
  };

  if (floatingBackToTop) {
    const modalContent = modal?.querySelector('.modal-content');
    const guideContent = modal2?.querySelector('.modal-content');
    
    floatingBackToTop.onclick = () => {
      if (modal && modal.style.display === 'flex' && modalContent) {
        modalContent.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }
      if (modal2 && modal2.style.display === 'flex' && guideContent) {
        guideContent.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }
    };

    if (modalContent) {
      modalContent.addEventListener('scroll', () => {
        if (modalContent.scrollTop > 150) {
          showBackToTop();
        } else {
          hideBackToTop();
        }
      });
    }

    if (guideContent) {
      guideContent.addEventListener('scroll', () => {
        if (guideContent.scrollTop > 150) {
          showBackToTop();
        } else {
          hideBackToTop();
        }
      });
    }
  }

  // ================================== DROP DOWN ==================================
  if (helpBtn && dropdown) {
    helpBtn.onclick = (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    };

    document.addEventListener('click', () => {
      dropdown.classList.remove('active');
    });

    if (dropdownMenu) {
      dropdownMenu.onclick = (e) => e.stopPropagation();
    }
  }

  // ================================== MAIN MODAL ==================================
  const openModal1 = document.getElementById('openModal1');
  if (openModal1 && modal) {
    openModal1.onclick = () => {
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (dropdown) dropdown.classList.remove('active');
    };
  }

  if (closeModal && modal) {
    closeModal.onclick = () => {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
      hideBackToTop();
    };

    modal.onclick = (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        hideBackToTop();
      }
    };
  }

  // ================================== GUIDE MODAL ==================================
  const openModal2 = document.getElementById('openModal2');
  if (openModal2 && modal2) {
    openModal2.onclick = () => {
      modal2.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      if (dropdown) dropdown.classList.remove('active');
    };
  }

  if (openModal2Btn && modal && modal2) {
    openModal2Btn.onclick = () => {
      modal.style.display = 'none';
      modal2.style.display = 'flex';
    };
  }

  const closeModal2Fn = () => {
    if (modal2) {
      modal2.style.display = 'none';
      document.body.style.overflow = 'auto';
      hideBackToTop();
    }
  };

  if (closeModal2) closeModal2.onclick = closeModal2Fn;
  if (closeModal2Bottom) closeModal2Bottom.onclick = closeModal2Fn;

  if (modal2) {
    modal2.onclick = (e) => {
      if (e.target === modal2) closeModal2Fn();
    };
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal) modal.style.display = 'none';
      if (modal2) modal2.style.display = 'none';
      document.body.style.overflow = 'auto';
      hideBackToTop();
    }
  });


// ==================== LEFT DROPDOWN MENU ====================
    const menuTrigger = document.querySelector('.menu-trigger');
    const leftDropdown = document.querySelector('.left-dropdown');

    if (menuTrigger && leftDropdown) {
        menuTrigger.onclick = (e) => {
            e.stopPropagation();
            leftDropdown.classList.toggle('active');
        };

        document.addEventListener('click', () => {
            leftDropdown.classList.remove('active');
        });

        document.querySelector('.left-menu')?.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

});