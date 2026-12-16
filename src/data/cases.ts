// Keys match the original Spanish project titles, even on translated cards.
export const cases = [
  {
    key: 'PONIA', slug: 'ponia', name: 'PONIA',
    es: ['Diagnóstico de IA para negocios en México', '¿Por dónde empezar a automatizar?', 'El cotizador de PONIA prepara un resumen del proyecto en el navegador. Sirve para concretar qué trabajo requiere una empresa antes de hablar de desarrollo.', 'Una tienda que recibe pedidos por mensaje puede empezar por describir qué datos copia a mano y qué decisiones debe revisar una persona. Ese ejemplo permite delimitar el primer proceso.'],
    en: ['AI consulting for businesses in Mexico', 'Which task should a business automate first?', 'PONIA prepares a project summary in the browser. The estimator helps a business describe the work it needs before discussing development.', 'For example, a store taking orders by message can list the fields staff copy manually and the decisions that require human review. That defines the scope of the first workflow.'],
  },
  {
    key: 'LicitaBot', slug: 'licitabot', name: 'LicitaBot',
    es: ['Licitaciones de ComprasMX por sector', '¿Cómo localizar licitaciones de tecnología en México?', 'LicitaBot reúne convocatorias públicas de ComprasMX y las clasifica por rubro. El catálogo permite comenzar por el sector de tecnología y consultar las fichas de cada procedimiento.', 'La captura programada registra cambios en las convocatorias. Antes de preparar una propuesta, verifica plazos y requisitos en la publicación oficial.'],
    en: ['Mexican procurement notices by sector', 'How can I find public technology tenders in Mexico?', 'LicitaBot collects public notices from ComprasMX and groups them by sector. Start with technology in the catalog and open a procurement record for details.', 'Scheduled collection tracks changes to notices. Confirm deadlines and requirements in the official publication before preparing a bid.'],
  },
  {
    key: 'ProBike - Sitio Web', slug: 'probike', name: 'ProBike Mérida', website: true,
    es: ['Accesorios de ciclismo en Mérida', '¿Cómo encontrar productos y ubicar la tienda?', 'El sitio de ProBike reúne marcas, categorías de accesorios y la ubicación de la tienda en Mérida, Yucatán. Un ciclista puede revisar los tipos de equipamiento y consultar disponibilidad por WhatsApp.', 'La navegación en Angular conecta el catálogo con la ubicación y el contacto. Por ejemplo, al buscar un casco se puede preguntar por la talla antes de ir a la tienda.'],
    en: ['Cycling accessories in Mérida', 'How can riders find products and locate the store?', 'The ProBike website brings together brands, accessory categories and the store location in Mérida, Yucatán. Riders can browse equipment and ask about availability on WhatsApp.', 'The Angular navigation connects the catalog to directions and contact options. A rider looking for a helmet can check sizing before visiting the shop.'],
  },
  {
    key: 'Query Converter AI', slug: 'query-converter-ai', name: 'Query Converter AI',
    es: ['Conversión de consultas entre bases de datos', '¿Cómo comprobar una conversión de SQL a MongoDB?', 'Query Converter AI permite convertir y explicar consultas con un modo de IA opcional. Para revisar el resultado, compara las filas y documentos que devuelve cada versión sobre datos de prueba.', 'Por ejemplo, SELECT name FROM users WHERE active = 1 selecciona únicamente nombres. En MongoDB, si active también es numérico, la proyección equivalente debe excluir _id además de incluir name.'],
    en: ['Converting database queries', 'How do I verify a SQL to MongoDB conversion?', 'Query Converter AI converts and explains queries with an optional AI mode. Compare the rows and documents returned by both versions on test data.', 'For example, SELECT name FROM users WHERE active = 1 returns names only. In MongoDB, assuming active is also numeric, the equivalent projection must exclude _id as well as include name.'],
  },
  {
    key: 'Portfolio Assistant', slug: 'portfolio-assistant', name: 'Portfolio Assistant',
    es: ['Asistente de portafolio con IA', '¿Cómo se comparte un asistente entre sitios?', 'Un componente de chat envía preguntas sobre mi experiencia y mis proyectos a una API común. El mismo servicio atiende las versiones de Astro y GitHub Pages.', 'Las funciones de Vercel centralizan la selección del proveedor de IA y los límites de solicitudes. Puedes probar con una pregunta concreta como «¿Qué proyectos usan PostgreSQL?»'],
    en: ['AI portfolio assistant', 'How can two sites share one assistant?', 'A chat widget sends questions about my experience and projects to a shared API. The same service supports the Astro and GitHub Pages versions.', 'Vercel Functions handle AI provider selection and rate limits. Try a specific question such as “Which projects use PostgreSQL?”'],
  },
  {
    key: 'FindMyJob', slug: 'findmyjob', name: 'FindMyJob',
    es: ['Seguimiento privado de postulaciones', '¿Cómo organizar los próximos pasos de una búsqueda de empleo?', 'FindMyJob agrupa las postulaciones por etapa y muestra los seguimientos pendientes. El panel privado permite revisar respuestas por mes y exportar registros tras iniciar sesión.', 'Ejemplo ficticio de uso. Una candidatura enviada el lunes pasa a entrevista el jueves. Se programa un seguimiento para la semana siguiente y se actualiza la etapa al recibir respuesta. Esta ficha mantiene los registros personales en privado.'],
    en: ['Private job application tracking', 'How do I keep track of job search follow-ups?', 'FindMyJob groups applications by stage and shows upcoming follow-ups. Its private dashboard includes monthly response analytics and authenticated CSV exports.', 'In a fictional example, an application submitted on Monday reaches the interview stage on Thursday. The applicant schedules a follow-up for next week and updates the stage when a reply arrives. Personal records stay private.'],
  },
];

export const casePath = (slug: string, en: boolean) =>
  en ? `/en/projects/${slug}/` : `/proyectos/${slug}/`;
