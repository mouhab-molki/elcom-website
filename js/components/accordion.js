/** الأكورديون: إبقاء عنصر <details> واحد فقط مفتوحاً داخل كل .accordion. */
export function initAccordion() {
  document.querySelectorAll('.accordion').forEach((group) => {
    group.querySelectorAll('details').forEach((details) => {
      details.addEventListener('toggle', () => {
        if (details.open) {
          group.querySelectorAll('details').forEach((other) => {
            if (other !== details) other.open = false;
          });
        }
      });
    });
  });
}
