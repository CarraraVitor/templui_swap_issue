(function () {
  'use strict';
  
  let openSheetId = null;
  
  // Open sheet
  function openSheet(sheetId) {
    const backdrop = document.getElementById(sheetId);
    const content = document.getElementById(sheetId + '-content');
    if (!backdrop || !content) return;
    
    openSheetId = sheetId;
    backdrop.setAttribute('data-tui-sheet-open', 'true');
    content.setAttribute('data-tui-sheet-open', 'true');
    document.body.style.overflow = 'hidden';
    
    // Update triggers
    document.querySelectorAll(`[data-tui-sheet-trigger="${sheetId}"]`).forEach(trigger => {
      trigger.setAttribute('data-tui-sheet-open', 'true');
    });
  }
  
  // Close sheet
  function closeSheet(sheetId) {
    const backdrop = document.getElementById(sheetId);
    const content = document.getElementById(sheetId + '-content');
    if (!backdrop || !content) return;
    
    backdrop.setAttribute('data-tui-sheet-open', 'false');
    content.setAttribute('data-tui-sheet-open', 'false');
    
    // Update triggers
    document.querySelectorAll(`[data-tui-sheet-trigger="${sheetId}"]`).forEach(trigger => {
      trigger.setAttribute('data-tui-sheet-open', 'false');
    });
    
    // Reset body overflow after animation
    setTimeout(() => {
      if (backdrop.getAttribute('data-tui-sheet-open') === 'false') {
        if (openSheetId === sheetId) {
          openSheetId = null;
          document.body.style.overflow = '';
        }
      }
    }, 300);
  }
  
  // Event delegation
  document.addEventListener('click', (e) => {
    // Handle trigger clicks
    const trigger = e.target.closest('[data-tui-sheet-trigger]');
    console.log("trigger? ", trigger)
    if (trigger) {
      const sheetId = trigger.getAttribute('data-tui-sheet-trigger');
      const backdrop = document.getElementById(sheetId);
      if (backdrop?.getAttribute('data-tui-sheet-open') === 'true') {
        console.log("close by reclick on trigger")
        closeSheet(sheetId);
      } else {
        openSheet(sheetId);
      }
      return;
    }
    
    // Handle close button clicks
    const closeBtn = e.target.closest('[data-tui-sheet-close]');
    console.log("closeBtn? ", closeBtn)
    if (closeBtn && openSheetId) {
      console.log("close by closeBtn")
      closeSheet(openSheetId);
      return;
    }
    
    // Handle backdrop click
    console.log(openSheetId, e.target.id, e.target)
    if (openSheetId && e.target.id === openSheetId && e.target.hasAttribute('data-tui-sheet-component')) {
      console.log("close by backdrop")
      closeSheet(openSheetId);
    }

    console.log("no if statement ran")
  });
  
  // ESC key handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openSheetId) {
      closeSheet(openSheetId);
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const triggers = document.querySelectorAll("[data-tui-sheet-trigger]");
    for (const trigger of triggers) {
        const sheet = document.getElementById(trigger.dataset.tuiSheetTrigger);
        const isOpen = sheet.dataset.tuiSheetOpen;
        if (isOpen) {
            openSheetId = sheet.id

            // this return is the reason i used a for loop instead of forEach,
            // the intention is to do an early return on the whole setup code 
            // as soon as we find an open sheet. 
            // i am not sure if that is the best approach though
            return
        }
    }
  });
})();
