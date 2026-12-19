// Privacy policy and terms of use, in Spanish and English (spec 4.1, 7). They describe
// what the app really does; update them in the same PR as any change to what is
// collected or to the services used (and bump UPDATED).
// Contact address: the owner's personal Gmail (control-center decision, 1 nov 2026).
import { BRAND_NAME } from '../brand/name';

export const UPDATED = { privacy: '2026-12-06', terms: '2026-11-27' };
export const CONTACT_EMAIL = 'aldairdejesushoyostorres@gmail.com';

const B = BRAND_NAME;

export const LEGAL = {
  es: {
    privacy: {
      title: 'Privacidad',
      lead: `${B} es gratis, sin anuncios y para estudiantes, muchos de ellos menores de edad. Por eso recogemos lo mínimo y nunca vendemos ni compartimos tus datos para publicidad.`,
      sections: [
        { title: 'Sin cuenta', body: [
          'Puedes practicar sin crear una cuenta. Tu progreso (qué respondiste, qué toca repasar y tu racha), el idioma y el tema se guardan solo en tu dispositivo. No nos llegan.',
          'Los exámenes en curso guardan temporalmente tus respuestas, marcas y hora de entrega en esta pestaña para poder recargarla. El borrador se elimina al terminar, salir del examen o cambiar de cuenta.',
          'Para borrarlos, borra los datos de este sitio en tu navegador.',
        ] },
        { title: 'Con cuenta (opcional, a partir de los 13 años)', body: [
          'Si creas una cuenta guardamos: tu correo (para iniciar sesión), un nombre si decides ponerlo, la fecha en que confirmaste tener 13 años o más, y tu progreso, para que lo tengas en todos tus dispositivos.',
          'Si entras con Google, Google confirma tu correo. Supabase, el servicio que gestiona el acceso, puede guardar un enlace a tu foto de perfil de Google. Bisectriz no muestra esa foto ni solicita acceso a tus contactos.',
          'Al iniciar sesión, el progreso de ese dispositivo se une al de tu cuenta. Al cerrar sesión, se borra del dispositivo y sigue en tu cuenta.',
          'Si han pasado 30 días desde que creaste tu cuenta y todavía no has confirmado tu edad ni tienes progreso guardado en la nube, eliminamos la cuenta incompleta.',
          'Puedes borrar tu cuenta cuando quieras desde la app: se borran la cuenta y todo su progreso.',
        ] },
        { title: 'Estadísticas y errores', body: [
          'Contamos las visitas a cada página con Vercel Web Analytics, que no usa cookies ni te identifica. Las direcciones se envían sin lo que va después de "?" o "#".',
          'Si la app falla, se envía un informe técnico del error a Sentry (el navegador, la pantalla y el error), sin tu dirección IP ni tu correo. Si tienes cuenta, solo va un identificador interno.',
        ] },
        { title: 'Quién nos ayuda', body: [
          'Vercel aloja el sitio; Supabase guarda las cuentas y el progreso en la nube; Resend envía los correos de inicio de sesión; Sentry recibe los informes de errores. Pueden estar fuera de tu país (por ejemplo, en Estados Unidos) y solo usan los datos para prestarnos ese servicio.',
        ] },
        { title: 'Lo que nunca hacemos', body: [
          'No mostramos anuncios, no vendemos datos, no usamos rastreadores de publicidad y no hay chat ni inteligencia artificial que lea lo que escribes.',
        ] },
      ],
    },
    terms: {
      title: 'Términos de uso',
      lead: `Al usar ${B} aceptas estas condiciones. Son cortas a propósito.`,
      sections: [
        { title: 'El servicio', body: [
          `${B} es una plataforma gratuita para practicar matemática. Hacemos lo posible por que cada respuesta y cada explicación sean correctas, pero el servicio se ofrece "tal cual", sin garantías, y puede cambiar o detenerse.`,
          'Los puntajes del simulacro son una estimación y no predicen tu resultado oficial.',
        ] },
        { title: 'Cuentas', body: [
          'Las cuentas son opcionales y están disponibles a partir de los 13 años. Cuida el acceso a tu correo. Es tu forma de entrar.',
        ] },
        { title: 'Uso aceptable', body: [
          'No intentes dañar el servicio, saturarlo, acceder a datos de otras personas ni copiar el banco de preguntas de forma automática.',
        ] },
        { title: 'Contenido y marcas', body: [
          `Las preguntas, explicaciones y figuras de ${B} pertenecen a sus autores y no pueden copiarse sin permiso. El código de la app tiene licencia MIT.`,
          'SAT es una marca registrada de College Board, que no participa en este sitio ni lo respalda.',
        ] },
        { title: 'Cambios', body: [
          'Si cambiamos estos términos o la política de privacidad, actualizamos la fecha de esta página.',
        ] },
      ],
    },
    contact: 'Para preguntas sobre tus datos, escribe a {email}.',
    contactPending: 'El correo de contacto se publicará aquí antes del lanzamiento.',
    updated: 'Última actualización: {date}',
  },
  en: {
    privacy: {
      title: 'Privacy',
      lead: `${B} is free, ad-free and made for students, many of them minors. So we collect the minimum and never sell or share your data for advertising.`,
      sections: [
        { title: 'Without an account', body: [
          'During an exam this tab temporarily stores your answers, flags and deadline so you can reload. Finishing, explicitly leaving the exam or changing accounts clears the draft.',
          'You can practice without an account. Your progress (what you answered, what is due for review and your streak), your language and your theme are stored only on your device. They never reach us.',
          "To erase them, clear this site's data in your browser.",
        ] },
        { title: 'With an account (optional, 13 and older only)', body: [
          'If you create an account we store: your email (to sign in), a name if you choose to add one, the date you confirmed you are 13 or older, and your progress, so you have it on all your devices.',
          'If you sign in with Google, Google confirms your email. Supabase, the service that manages sign-in, may store a link to your Google profile photo. Bisectriz does not display the photo or request access to your contacts.',
          'When you sign in, the progress on that device joins your account. When you sign out, it is erased from the device and stays in your account.',
          'If 30 days have passed since you created your account and you still have neither confirmed your age nor saved any progress to the cloud, we delete the incomplete account.',
          'You can delete your account at any time from the app: the account and all its progress are erased.',
        ] },
        { title: 'Statistics and errors', body: [
          "We count visits to each page with Vercel Web Analytics, which uses no cookies and doesn't identify you. Addresses are sent without anything after \"?\" or \"#\".",
          'If the app crashes, a technical error report goes to Sentry (the browser, the screen and the error), without your IP address or email. If you have an account, only an internal identifier is included.',
        ] },
        { title: 'Who helps us', body: [
          'Vercel hosts the site; Supabase stores accounts and progress in the cloud; Resend sends the sign-in emails; Sentry receives error reports. They may be outside your country (for example, in the United States) and use the data only to provide that service to us.',
        ] },
        { title: 'What we never do', body: [
          'We show no ads, sell no data, use no advertising trackers, and there is no chat or AI reading what you write.',
        ] },
      ],
    },
    terms: {
      title: 'Terms of use',
      lead: `By using ${B} you accept these terms. They are short on purpose.`,
      sections: [
        { title: 'The service', body: [
          `${B} is a free platform for practicing math. We work hard to make every answer and explanation correct, but the service is provided "as is", without warranties, and may change or stop.`,
          'Mock test scores are estimates and do not predict your official result.',
        ] },
        { title: 'Accounts', body: [
          'Accounts are optional and only for people 13 and older. Keep access to your email safe: it is how you sign in.',
        ] },
        { title: 'Acceptable use', body: [
          "Don't try to harm or overload the service, access other people's data, or copy the question bank automatically.",
        ] },
        { title: 'Content and trademarks', body: [
          `The questions, explanations and figures on ${B} belong to their authors and may not be copied without permission. The app's code is MIT-licensed.`,
          'SAT is a registered trademark of the College Board, which is not involved with and does not endorse this site.',
        ] },
        { title: 'Changes', body: [
          'If we change these terms or the privacy policy, we update the date on this page.',
        ] },
      ],
    },
    contact: 'For questions about your data, write to {email}.',
    contactPending: 'The contact email will be published here before launch.',
    updated: 'Last updated: {date}',
  },
};
