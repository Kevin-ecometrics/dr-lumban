import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export default function PediatricOtolaryngologyPage() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const accordionItems: AccordionItem[] = [
    {
      id: "accordion1",
      title: "¿Cómo puedo saber si mi hijo tiene sinusitis?",
      content: (
        <div className="text-gray-700 space-y-4">
          <p>
            La sinusitis en los niños es diferente de la sinusitis en adultos.
            Los siguientes síntomas pueden indicar una infección en los senos en
            su hijo:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              Escalofríos que duran de 10 a 14 días o fiebre leve a moderada.
            </li>
            <li>Moco espeso, de color amarillo-verde.</li>
            <li>
              Goteo post-nasal, que a veces se manifiesta como un dolor de
              garganta, tos, mal aliento y/o vómitos.
            </li>
            <li>Dolor de cabeza, por lo general en niños de 6 años o más.</li>
            <li>Irritabilidad.</li>
            <li>Energía baja.</li>
            <li>Hinchazón alrededor de los ojos.</li>
          </ul>
          <p>
            Los niños pequeños tienen sistemas inmunitarios inmaduros y son más
            propensos a las infecciones de la nariz, los senos paranasales y los
            oídos, sobre todo en los primeros años de vida. Estas son causadas
            con mayor frecuencia por infecciones virales (resfriados), y pueden
            ser agravados por las alergias. Sin embargo, cuando su hijo
            permanece enfermo más allá de los habituales siete a diez días,es
            probable que tenga una infección llamada Sinusitis.
          </p>
          <p>
            Usted puede reducir el riesgo de infecciones de la nariz de su hijo
            ,mediante la reducción de la exposición a las alergias ambientales
            conocidas y contaminantes como el humo del tabaco, la reducción de
            su / su tiempo en la guardería, y el tratamiento de la enfermedad de
            reflujo ácido del estómago.
          </p>
        </div>
      ),
    },
    {
      id: "accordion2",
      title: "Cuando roncar no es tan lindo. Los niños y la apnea del sueño",
      content: (
        <div className="text-gray-700 space-y-4">
          <p>
            A menudo es lindo cuando los niños tratan de imitar a sus padres.
            Sin embargo, cuando se trata de los ronquidos, no es cosa de risa y
            es anormal en los niños. En realidad, los niños son versiones no más
            pequeñas de los adultos y el ronquido suele indicar un problema
            subyacente más grave, como la apnea obstructiva del sueño (OSA).
          </p>
          <p>
            Como vamos a la deriva en las etapas más profundas del sueño,
            nuestros músculos se relajan permitiendo progresivamente nuestras
            amígdalas se desplacen hacia el interior. En los niños con amígdalas
            agrandadas, este cambio de frecuencia bloquea el paso de la
            respiración que lleva a dormir excitación, una etapa de sueño más
            ligero, y más alto nivel de conciencia. Como resultado, los niños
            experimentan una mala noche de sueño que causa el agotamiento del
            día siguiente, independientemente de la cantidad de tiempo de sueño.
          </p>
          <p>
            Estudios recientes han demostrado que el rendimiento escolar de los
            niños sufre de manera significativa como resultado de los patrones y
            las interrupciones de sueño de calidad de sueño pobres. Trastorno de
            déficit de atención y problemas de conducta y disciplinarias, son
            más evidentes en los niños con AOS. Incluso su mejor alumno sufrirá
            sin una buena noche de descanso.
          </p>
          <p>
            <strong>¿Cuál es la solución?</strong> En primer lugar, una historia
            exacta de sueño es esencial. Los niños que roncan deben ser
            evaluados por un otorrinolaringólogo (especialista en oído, nariz y
            garganta), sobre todo si tienen agrandamiento de las amígdalas. Si
            se diagnostica OSA, extirpación de las amígdalas y las adenoides se
            recomienda como primera línea de tratamiento. Con las nuevas
            técnicas como la Radiofrecuencia , los pacientes se recuperan más
            rápido y son capaces de volver a su dieta y actividades normales más
            pronto. Una vez que se realiza la cirugía, hay un cambio radical,
            los niños son más saludables,mejora su calidad de sueño y estimula
            su crecimiento.
          </p>
        </div>
      ),
    },
    {
      id: "accordion3",
      title: "¿Qué son los tubos de ventilación?",
      content: (
        <div className="text-gray-700 space-y-4">
          <p>
            Los tubos de ventilación son pequeños cilindros, de 1mm de diametro,
            colocados a través del tímpano (membrana timpánica) para permitir
            que entre el aire en el oído medio. Ellos también pueden ser
            llamados tubos de timpanostomía, tubos de miringotomía, tubos
            auditivo o de descompresión . Estos tubos pueden ser hechas de
            plástico, metal, o de teflón y pueden tener un revestimiento
            destinado a reducir la posibilidad de infección.
          </p>
          <p>
            Hay dos tipos básicos de tubos de ventilación: a corto plazo y a
            largo plazo. Los Tubos de corto plazo son más pequeños y por lo
            general permanecen en el lugar durante seis meses a un año antes de
            caer por su cuenta. Los Tubos a largo plazo son más grandes y tienen
            bridas que les sujetan en su lugar por un período de tiempo más
            largo. Los Tubos de largo plazo pueden caer por su cuenta, pero ,
            por lo general, deben ser extraídos por un otorrinolaringólogo.
          </p>
        </div>
      ),
    },
    {
      id: "accordion4",
      title: "¿Quién necesita de tubos de ventilación?",
      content: (
        <div className="text-gray-700 space-y-4">
          <p>
            Los tubos de ventilación se recomienda a menudo cuando una persona
            experimenta repiten infección del oído medio (otitis media aguda) o
            ha pérdida causada por la presencia persistente de líquido en el
            oído medio (otitis media con derrame) audiencia. Estas condiciones
            ocurren con más frecuencia en niños, pero también puede estar
            presente en los adolescentes y adultos, y puede conducir a problemas
            del habla y del equilibrio, pérdida de la audición, o cambios en la
            estructura de la membrana del tímpano.
          </p>
          <p>
            Otras afecciones menos comunes que pueden justificar la colocación
            de tubos de ventilación son malformaciones del tímpano o trompa de
            Eustaquio, el Síndrome de Down, paladar hendido, y barotrauma
            (lesión en el oído medio causada por una reducción de la presión de
            aire), que suele presentarse con cambios de altitud tales como el
            vuelo y buceo.
          </p>
          <p>
            Cada año, más de medio millón de cirugías de tubo de oído se llevan
            a cabo en los niños, por lo que es la cirugía más común de la
            infancia se realiza con anestesia. La edad media de la inserción del
            tubo del oído es de uno a tres años de edad. Inserción de tubos en
            los oídos pueden:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              Restaurar la périda de audición causada por el líquido del oído
              medio.
            </li>
            <li>Reducir el riesgo de futuras infecciones de oído.</li>
            <li>
              Mejorar los problemas de comportamiento y de sueño causados por
              infecciones crónicas del oído.
            </li>
            <li>Mejorar los problemas del habla y problemas de equilibrio.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "accordion5",
      title: "¿Cómo se insertan los tubos auditivos?",
      content: (
        <div className="text-gray-700 space-y-4">
          <p>
            Los tubos de ventilación se insertan a través de un procedimiento
            quirúrgico ambulatorio llamado miringotomía. Una miringotomía se
            refiere a una incisión (de 1 a 2 milímetros) en el tímpano o
            membrana timpánica. Esto se realiza con mayor frecuencia bajo un
            microscopio quirúrgico con un pequeño bisturí, pero también se puede
            lograr con un láser. Si no se inserta un tubo en el oído, el agujero
            se curaría y cerraria dentro de unos pocos días. Para evitar esto,
            el tubo de ventilación se coloca para mantenerlo abierto y permitir
            que el aire alcance el espacio del oído medio (ventilación).
          </p>
        </div>
      ),
    },
    {
      id: "accordion6",
      title: "Cirugía de canal auditivo",
      content: (
        <div className="text-gray-700 space-y-4">
          <p>
            La anestesia general ligera (gas hilarante) se administra a los
            niños pequeños. Algunos niños mayores y los adultos pueden ser
            capaces de tolerar el procedimiento sin anestesia. Una miringotomía
            se realiza y el líquido detrás del tímpano (en el espacio del oído
            medio) se succiona. El tubo de ventilación se coloca . Se pueden
            administrar gotas para los oídos, después de que se coloca el tubo .
            El procedimiento suele durar menos de 15 minutos y los pacientes
            despiertan rápidamente.
          </p>
          <p>
            A veces, el otorrinolaringólogo recomendará la retirada del tejido
            adenoideo (tejido linfático situado en la vía aérea superior detrás
            de la nariz) cuando se colocan tubos en los oídos. Esto a menudo se
            considera cuando es necesaria una inserción de tubos de repetición.
            Las investigaciones actuales indican que la eliminación simultánea
            tejido adenoideo con la colocación de tubos en los oídos puede
            reducir el riesgo de infección del oído recurrentes y la necesidad
            de repetir la cirugía.
          </p>
        </div>
      ),
    },
    {
      id: "accordion7",
      title: "¿Qué esperar después de esta cirugía?",
      content: (
        <div className="text-gray-700 space-y-4">
          <p>
            Después de la cirugía, el paciente es monitoreado en la sala de
            recuperación y por lo general van a casa dentro de unas horas . Los
            pacientes suelen experimentar poco o ningún dolor postoperatorio,
            pero somnolencia, irritabilidad y / o náuseas por la anestesia puede
            ocurrir temporalmente. La pérdida de la audición causada por la
            presencia de líquido del oído medio, se resuelve inmediatamente
            después de la cirugía. Los niños suelen oír mucho mejor, tanto que
            se quejan de que los sonidos normales les parecen demasiado altos.
            El Dr. Lumban le proporcionará instrucciones postoperatorias
            específicas para cada paciente incluyendo cuándo buscar atención
            inmediata y el seguimiento de las citas.
          </p>
          <p>
            Para evitar la posibilidad de bacterias que entran en el oído medio
            a través del tubo de ventilación, los médicos pueden recomendar
            mantener los oídos secos mediante el uso de tapones para los oídos u
            otros dispositivos estancos durante las actividades de baño,
            piscinas y agua.
          </p>
          <p>
            Sin embargo, investigaciones recientes sugieren que la protección
            del oído puede no ser necesario, excepto cuando se bucea o
            participar en las actividades de agua en el agua sucia, como lagos y
            ríos. Los padres deben consultar con el médico acerca de la
            protección de oído después de la cirugía.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Otorrinopediatría
          </h1>
          <p className="text-xl text-blue-600 font-semibold">
            Conozca sobre diferentes enfermedades de nariz, oído y garganta en
            niños
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
              Acerca de la Otorrino Pediatría / Niños
            </h2>
            <p>
              Los niños y adolescentes no deben confundirse con los adultos para
              el diagnóstico y tratamiento de enfermedades de Oído, Nariz y
              Garganta . Si bien existen similitudes fundamentales con un
              adulto, la estatura de una persona joven, el peso, el sistema
              inmunológico, el desarrollo físico y mental requieren un cuidado
              especial y consideración. Una dosificación adecuada y la selección
              de los medicamentos; observación de (recurrentes) dolencias agudas
              y crónicas, y viendo las señales no verbales que un niño presenta
              son de suma importancia en el tratamiento de su hijo.
            </p>
            <p>
              El Dr. Lumban cuenta con el personal, las instalaciones
              capacitados y el equipo necesario para el tratamiento de todas las
              áreas de Otorrinolaringología Pediátrica. Vamos a trabajar muy de
              cerca con la familia,con su pediatra, para que su hijo siga
              creciendo sanamente.
            </p>
          </div>

          {/* Questions Accordion */}
          <div className="mt-12 bg-blue-50 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Preguntas Importantes
            </h2>

            <div className="space-y-4">
              {accordionItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
                  initial={false}
                >
                  <motion.button
                    className="w-full flex justify-between items-center p-6 text-left font-semibold text-gray-800 hover:bg-blue-50 transition-colors"
                    onClick={() => toggleAccordion(item.id)}
                    whileHover={{ backgroundColor: "rgba(239, 246, 255, 0.5)" }}
                    whileTap={{ scale: 0.995 }}
                  >
                    <span>{item.title}</span>
                    <motion.svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ rotate: openAccordion === item.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </motion.svg>
                  </motion.button>

                  <AnimatePresence initial={false}>
                    {openAccordion === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: {
                            height: { duration: 0.3 },
                            opacity: { duration: 0.2, delay: 0.1 },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: { duration: 0.3 },
                            opacity: { duration: 0.2 },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6">{item.content}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-12 bg-green-50 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Preguntas Frecuentes
            </h2>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-green-700 mb-4">
                ¿Mi hijo tiene sinusitis?
              </h3>
              <p className="text-gray-700 text-lg mb-6">
                No dude en agendar una cita con el Dr. Lumbán, y él podrá
                responder todas sus dudas sobre este padecimiento y diagnosticar
                correctamente a su hijo.
              </p>
            </div>
          </div>

          {/* Doctor Profile CTA */}
          <motion.div
            className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-8 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="md:w-2/3 mb-6 md:mb-0">
                <h3 className="text-2xl font-bold mb-4">
                  Conozca sobre el Dr. Lumbán
                </h3>
                <p className="text-lg">
                  El Dr. Lumbán tiene años de experiencia dentro del campo de la
                  otorrinolaringología, prestando un servicio de calidad y trato
                  amable.
                </p>
              </div>
              <div className="md:w-1/3 text-center md:text-right">
                <motion.a
                  href="/perfil/"
                  className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  VER PERFIL COMPLETO
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
