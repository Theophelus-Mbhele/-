function toggleAnnouncement(button) {
  const announcement = button.previousElementSibling;
  announcement.classList.toggle('expanded');
  button.textContent = announcement.classList.contains('expanded') 
    ? 'Свернуть' : 'Читать далее';
}