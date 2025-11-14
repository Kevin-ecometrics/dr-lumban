import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RhinoplastyPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const patientImages = Array.from({ length: 15 }, (_, i) => i + 1);

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % patientImages.length);
    }
  };

  const goToPrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        (selectedImage - 1 + patientImages.length) % patientImages.length
      );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            CIRUGÍA COSMÉTICA DE NARIZ
          </h1>
          <p className="text-xl text-blue-600 font-semibold">
            Aquí encontrará toda la información sobre la cirugía de rinoplastía
            o cosmética de nariz
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Introduction */}
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
              ¿Qué es la Rinoplastía?
            </h2>
            <p>
              La cirugía plástica de la nariz es uno de los procedimientos
              cosméticos más frecuentemente realizados, pero también es uno de
              los más desafiantes. El tipo de operación que se practica, depende
              del tipo de cambios que uno está buscando. Las diferencias
              anatómicas de la nariz humana son innumerables.
            </p>
            <p>
              Usted puede sentir que su nariz es demasiado grande, pequeño,
              ancho, estrecho, puntiagudo, colgante, sobre proyectada o
              simplemente poco atractiva.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg">
              <p className="text-blue-800 font-semibold">
                Algunos optan por someterse a una rinoplastia para alterar o
                restar importancia a su origen étnico; otros pueden haber
                sufrido un accidente en su nariz o requerir una revisión de la
                rinoplastía, para corregir un resultado menos estético,
                realizado por otro cirujano.
              </p>
            </div>
            <p>
              En cualquier caso, ser infeliz o acomplejado(a) por sus rasgos
              faciales es algo que el Dr. Lumban entiende y toma muy en serio.
              Él cree firmemente que la cirugía plástica de la nariz es un medio
              extraordinario para desatar miradas sorprendentes y mejorar la
              confianza en sí mismo mediante la creación de un "tú mejorado".
            </p>
            <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
              <p className="text-yellow-800 font-semibold">
                Aunque la nariz puede parecer una simple parte de su cara, en
                realidad es una estructura bastante complicada. Las formas del
                cartílagos, huesos y piel que la cubre, y la relación de todas
                estas estructuras entre sí, contribuyen a esta complejidad.
              </p>
            </div>
            <p>
              Es de suma importancia que un experimentado cirujano en
              rinoplastía tome las decisiones y el juicio para ofrecerle los
              excelentes resultados que uno espera y demanda. Los resultados
              consistentes, en la cirugía estética de nariz del Dr. Lumbán son
              debidos a su experiencia de más de 20 años, su dedicación y
              actualización, convirtiéndolo en uno de los mejores cirujanos de
              nariz de México. Ya se trate de una cirugía nasal primaria o de
              revisión, las técnicas del Dr. Lumbán para la rinoplastia son,
              literalmente, "de vanguardia".
            </p>
          </div>

          {/* Types of Rhinoplasty */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              Tipos de cirugía de nariz
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Functional Rhinoplasty */}
              <motion.div
                className="bg-green-50 rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-xl font-bold text-green-700 mb-4">
                  Rinoplastía Funcional
                </h3>
                <p className="text-gray-700">
                  Se practica en personas con problemas respiratorios, debido a
                  desviación del septum (tabique), deformaciones de los huesos
                  nasales o alergias. La corrección de estos problemas también
                  implicará una mejoría de la apariencia estética de la nariz.
                </p>
              </motion.div>

              {/* Aesthetic Rhinoplasty */}
              <motion.div
                className="bg-purple-50 rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3 className="text-xl font-bold text-purple-700 mb-4">
                  Rinoplastía Estética
                </h3>
                <p className="text-gray-700">
                  Los pacientes cuyo objetivo principal es la mejora estética en
                  la forma de su nariz. Por supuesto, el Dr. Lumban es un
                  cirujano calificado y conocedor de la anatomía de la nariz
                  asegurando que la respiración nasal no se sacrifique con la
                  cirugía.
                </p>
              </motion.div>

              {/* Revision Rhinoplasty */}
              <motion.div
                className="bg-red-50 rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-xl font-bold text-red-700 mb-4">
                  Rinoplastía de Revisión
                </h3>
                <p className="text-gray-700">
                  Los pacientes que han tenido una rinoplastia anterior y tienen
                  problemas posteriores con su respiración o que desean cambios
                  adicionales en el aspecto de la nariz. Estos casos suelen ser
                  considerablemente más difícil y ver a un especialista en
                  rinoplastia es una necesidad.
                </p>
              </motion.div>
            </div>
          </div>

          {/* More Information */}
          <div className="mt-12 bg-blue-50 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Más Información
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex items-start">
                <span className="text-blue-500 font-bold mr-3">•</span>
                <p className="text-gray-700">
                  Entender la cirugía de Rinoplastía
                </p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 font-bold mr-3">•</span>
                <p className="text-gray-700">¿Es la Rinoplastía para usted?</p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 font-bold mr-3">•</span>
                <p className="text-gray-700">
                  Tomar la decisión para la Rinoplastía
                </p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 font-bold mr-3">•</span>
                <p className="text-gray-700">
                  Qué esperar después de la cirugía
                </p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 font-bold mr-3">•</span>
                <p className="text-gray-700">Comprensión de la cirugía</p>
              </div>
              <div className="flex items-start">
                <span className="text-blue-500 font-bold mr-3">•</span>
                <p className="text-gray-700">
                  Candidatos ideales para remodelación de nariz
                </p>
              </div>
            </div>
          </div>

          {/* Patients Gallery */}
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Pacientes de Rinoplastía
            </h2>
            <p className="text-gray-600 text-center mb-8 text-lg">
              En esta galería encontrarás una muestra de lo que el Dr. Lumbán
              puede realizar por mejorar tu salud e imagen.
            </p>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-2">
              {patientImages.map((imageNumber, index) => (
                <motion.div
                  key={imageNumber}
                  className="relative overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 group"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openModal(index)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <img
                    src={`/pacientes/paciente${imageNumber}.jpg`}
                    alt={`Paciente ${imageNumber} de rinoplastía`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-sm font-medium">
                    Ver foto
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            className="mt-16 bg-blue-600 rounded-xl p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Tiene alguna duda?
            </h3>
            <p className="text-blue-100 text-lg mb-6">
              El Dr. Lumbán entiende que una cirugía es una gran decisión a
              tomar, es por eso que usted puede contactarlo por medio de su
              número telefónico, correo electrónico o solicitar una cita donde
              podrá aclarar todas sus dudas.
            </p>
            <motion.a
              href="/contacto/"
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              SOLICITA TU CONSULTA
            </motion.a>
          </motion.div>

          {/* Doctor Profile CTA */}
          <motion.div
            className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-8 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="md:w-2/3 mb-6 md:mb-0">
                <h3 className="text-2xl font-bold mb-4">
                  Conozca sobre el Dr. Lumbán
                </h3>
                <p className="text-lg">
                  El Dr. Lumbán tiene 23 años de experiencia dentro del campo de
                  la otorrinolaringología, especializado en Cirugía Estética de
                  Nariz, prestando un servicio de calidad y trato amable.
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

      {/* Modal mejorado */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="relative bg-white rounded-2xl overflow-hidden max-w-6xl w-full max-h-[90vh] flex flex-col"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header del modal */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4 flex justify-between items-center">
                <h3 className="text-white text-xl font-bold">
                  Galería de Pacientes - Rinoplastía
                </h3>
                <button
                  className="text-white hover:text-gray-200 text-2xl transition-colors"
                  onClick={closeModal}
                >
                  ✕
                </button>
              </div>

              {/* Contenido de la imagen */}
              <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Botón anterior */}
                  <button
                    className="absolute left-4 bg-white shadow-lg hover:bg-gray-50 text-gray-700 rounded-full p-3 transition-all z-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToPrev();
                    }}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>

                  {/* Imagen */}
                  <div className="max-w-4xl max-h-[60vh] flex items-center justify-center">
                    <img
                      src={`/pacientes/paciente${patientImages[selectedImage]}.jpg`}
                      alt={`Paciente ${patientImages[selectedImage]} de rinoplastía`}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                    />
                  </div>

                  {/* Botón siguiente */}
                  <button
                    className="absolute right-4 bg-white shadow-lg hover:bg-gray-50 text-gray-700 rounded-full p-3 transition-all z-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToNext();
                    }}
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Footer del modal */}
              <div className="bg-white border-t border-gray-200 px-6 py-4 flex justify-between items-center">
                <div className="text-gray-600">
                  Paciente {selectedImage + 1} de {patientImages.length}
                </div>
                <div className="flex items-center space-x-4">
                  {/* Miniaturas */}
                  <div className="flex space-x-2 overflow-x-auto max-w-[200px]">
                    {patientImages
                      .slice(
                        Math.max(0, selectedImage - 2),
                        Math.min(patientImages.length, selectedImage + 3)
                      )
                      .map((imgNum, index) => {
                        const actualIndex =
                          Math.max(0, selectedImage - 2) + index;
                        return (
                          <button
                            key={imgNum}
                            className={`w-10 h-10 rounded border-2 flex-shrink-0 ${
                              actualIndex === selectedImage
                                ? "border-blue-500"
                                : "border-gray-300"
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedImage(actualIndex);
                            }}
                          >
                            <img
                              src={`/pacientes/paciente${imgNum}.jpg`}
                              alt={`Miniatura ${imgNum}`}
                              className="w-full h-full object-cover rounded"
                            />
                          </button>
                        );
                      })}
                  </div>

                  {/* Controles de navegación */}
                  <div className="flex space-x-2">
                    <button
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToPrev();
                      }}
                    >
                      Anterior
                    </button>
                    <button
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToNext();
                      }}
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
