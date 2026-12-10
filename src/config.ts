/** While true, every page shows the beta banner and is marked noindex. */
export const BETA = false;

/** Contact details, used by the footer, the contact page and every course page. */
export const CONTACT = {
  phone: { display: '+49 451 92993380', href: 'tel:+4945192993380' },
  whatsapp: { display: '+49 1525 7560040', href: 'https://wa.me/4915257560040' },
  email: { display: 'info@globalsushiacademy.com', href: 'mailto:info@globalsushiacademy.com' },
} as const;
