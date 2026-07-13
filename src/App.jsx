import { motion } from 'framer-motion'
import { FaPhone, FaMapMarkerAlt, FaClock, FaWhatsapp } from 'react-icons/fa'
import { useState } from 'react'


function Separador() {
  return (
    <div className="flex items-center justify-center py-2">
      <div className="h-px bg-amber-200 w-24"></div>
      <div className="mx-3 text-amber-400 text-xl">✦</div>
      <div className="h-px bg-amber-200 w-24"></div>
    </div>
  )
}

export default function App() {
  const [imagenSeleccionada, setImagenSeleccionada] = useState(null)
  const [categoriaActiva, setCategoriaActiva] = useState('Entradas')
  const [indexActivo, setIndexActivo] = useState(0)

  const menu = {
    'Entradas': [
      { nombre: "Guacamole", precio: "$65", desc: "Aguacate fresco con jitomate, cebolla y cilantro", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
      { nombre: "Sopa de Lima", precio: "$75", desc: "Caldo tradicional yucateco con pollo y totopos", img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400" },
      { nombre: "Quesadillas", precio: "$70", desc: "Tortillas de maíz con queso Oaxaca derretido", img: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=400" },
      { nombre: "Elotes Asados", precio: "$45", desc: "Elotes con mayonesa, queso y chile en polvo", img: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400" },
    ],
    'Platos Fuertes': [
      { nombre: "Tacos de Birria", precio: "$85", desc: "Tacos jugosos con consomé, cebolla y cilantro", img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400" },
      { nombre: "Enchiladas Verdes", precio: "$95", desc: "Enchiladas bañadas en salsa verde con crema", img: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=400" },
      { nombre: "Pozole Rojo", precio: "$110", desc: "Tradicional pozole con tostadas y lechuga", img: "https://images.unsplash.com/photo-1604467794349-0b74285de7e7?w=400" },
      { nombre: "Chiles en Nogada", precio: "$150", desc: "Platillo emblema de México con nogada y granada", img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400" },
    ],
    'Bebidas': [
      { nombre: "Agua de Jamaica", precio: "$35", desc: "Fresca y natural, preparada al momento", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400" },
      { nombre: "Horchata", precio: "$35", desc: "Agua de arroz con canela y vainilla", img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
      { nombre: "Limonada", precio: "$30", desc: "Limonada natural con hierbabuena", img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400" },
      { nombre: "Café de Olla", precio: "$40", desc: "Café tradicional con canela y piloncillo", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400" },
    ],
    'Postres': [
      { nombre: "Flan Napolitano", precio: "$65", desc: "Postre clásico con caramelo y vainilla", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400" },
      { nombre: "Churros", precio: "$55", desc: "Churros crujientes con chocolate caliente", img: "https://images.unsplash.com/photo-1624371414361-e670edf4aa71?w=400" },
      { nombre: "Tres Leches", precio: "$70", desc: "Pastel esponjoso bañado en tres tipos de leche", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400" },
      { nombre: "Arroz con Leche", precio: "$50", desc: "Postre cremoso con canela y pasas", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400" },
    ],
  }

  return (
    <div className="font-sans bg-white">

      {/* Navbar */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-white/60 border-b border-white/20 shadow-sm px-6 py-4 flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🍽️</span>
          <div>
            <span className="text-xl font-bold text-amber-700">Casa</span>
            <span className="text-xl font-bold text-gray-800"> Briones</span>
          </div>
        </div>
        <div className="flex gap-6 text-sm">
          <a href="#nosotros" className="text-gray-700 font-medium hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 pb-1">Nosotros</a>
          <a href="#menu" className="text-gray-700 font-medium hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 pb-1">Menú</a>
          <a href="#galeria" className="text-gray-700 font-medium hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 pb-1">Galería</a>
          <a href="#contacto" className="text-gray-700 font-medium hover:text-amber-600 transition-colors border-b-2 border-transparent hover:border-amber-600 pb-1">Contacto</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="h-screen relative flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600"
            alt="Restaurante"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/55"></div>
        </div>
        <motion.div
          className="relative text-center text-white px-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-amber-400 tracking-widest uppercase text-sm mb-4">Bienvenidos a</p>
          <h1 className="text-7xl font-bold mb-4">Casa Briones</h1>
          <p className="text-xl text-gray-300 mb-8">Sabores auténticos de México desde 1995</p>
          <div className="flex gap-4 justify-center">
            <a href="#menu"
              className="bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition-all font-medium">
              Ver Menú
            </a>
            <motion.a
              href="#contacto"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-medium relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
              <span className="relative group-hover:text-amber-700 transition-colors duration-300">
                Reservar Mesa
              </span>
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Info rápida */}
      <section className="bg-amber-700 text-white py-6 px-6">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 text-center">
          <div className="flex items-center gap-2">
            <FaClock className="text-amber-300" />
            <span className="text-sm">Lun - Dom: 8:00 AM - 10:00 PM</span>
          </div>
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-amber-300" />
            <span className="text-sm">Av. Juárez 123, Apizaco, Tlaxcala</span>
          </div>
          <div className="flex items-center gap-2">
            <FaPhone className="text-amber-300" />
            <span className="text-sm">246 123 4567</span>
          </div>
        </div>
      </section>

      <Separador />

      {/* Estadísticas */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { numero: "30+", label: "Años de experiencia" },
            { numero: "500+", label: "Clientes satisfechos" },
            { numero: "50+", label: "Platillos en el menú" },
            { numero: "4.9⭐", label: "Calificación promedio" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <p className="text-4xl font-bold text-amber-600 mb-2">{stat.numero}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Separador />

      {/* Nosotros */}
      <section id="nosotros" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-amber-600 font-medium tracking-widest uppercase text-sm mb-3">Nuestra Historia</p>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Tradición y sabor desde 1995</h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Casa Briones nació con el sueño de traer los sabores más auténticos 
              de la cocina mexicana a cada mesa. Desde nuestros inicios, nos hemos 
              dedicado a usar ingredientes frescos y recetas tradicionales.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Cada platillo cuenta una historia, cada ingrediente es seleccionado 
              con cuidado para ofrecerte la mejor experiencia gastronómica.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
              alt="Cocina"
              className="rounded-2xl shadow-xl w-full h-80 object-cover"
            />
          </motion.div>
        </div>
      </section>

      <Separador />


     {/* Menú */}
      <section id="menu" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-medium tracking-widest uppercase text-sm mb-3">Lo que ofrecemos</p>
            <h2 className="text-4xl font-bold text-gray-800">Nuestro Menú</h2>
            <div className="w-16 h-1 bg-amber-600 mx-auto mt-4"></div>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {Object.keys(menu).map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategoriaActiva(cat); setIndexActivo(0) }}
                className={`px-5 py-2 rounded-full font-medium transition-all ${
                  categoriaActiva === cat
                    ? 'bg-amber-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Carrusel */}
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {menu[categoriaActiva].slice(indexActivo, indexActivo + 3).map((platillo, i) => (
                <motion.div
                  key={i}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.2 }}
                >
                  <img src={platillo.img} alt={platillo.nombre} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-gray-800">{platillo.nombre}</h3>
                      <span className="text-amber-600 font-bold">{platillo.precio}</span>
                    </div>
                    <p className="text-gray-500 text-sm">{platillo.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Flechas */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => setIndexActivo(Math.max(0, indexActivo - 3))}
                disabled={indexActivo === 0}
                className="w-10 h-10 rounded-full border border-amber-600 text-amber-600 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all disabled:opacity-30"
              >
                ←
              </button>
              <button
                onClick={() => setIndexActivo(Math.min(menu[categoriaActiva].length - 3, indexActivo + 3))}
                disabled={indexActivo + 3 >= menu[categoriaActiva].length}
                className="w-10 h-10 rounded-full border border-amber-600 text-amber-600 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      <Separador />

      {/* Galería */}
      <section id="galeria" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-medium tracking-widest uppercase text-sm mb-3">Nuestro espacio</p>
            <h2 className="text-4xl font-bold text-gray-800">Galería</h2>
            <div className="w-16 h-1 bg-amber-600 mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
              "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600",
              "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600",
              "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600",
              "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600",
              "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600",
            ].map((img, i) => (
              <motion.div
                key={i}
                className="overflow-hidden rounded-xl"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.10 }}
                transition={{ duration: 0.2 }}
                onClick={() => setImagenSeleccionada(img)}
              >
                <img
                  src={img}
                  alt={`Galería ${i + 1}`}
                  className="w-full h-48 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <Separador />

      {/* Testimonios */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-medium tracking-widest uppercase text-sm mb-3">Lo que dicen</p>
            <h2 className="text-4xl font-bold text-gray-800">Nuestros Clientes</h2>
            <div className="w-16 h-1 bg-amber-600 mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { nombre: "María García", comentario: "La mejor comida de Apizaco, sin duda. El pozole es espectacular y el servicio excelente.", estrellas: "⭐⭐⭐⭐⭐" },
              { nombre: "Carlos Martínez", comentario: "Venimos en familia cada domingo. Los tacos de birria son únicos, no los encuentras igual en ningún lado.", estrellas: "⭐⭐⭐⭐⭐" },
              { nombre: "Ana López", comentario: "El ambiente es muy acogedor y los precios muy accesibles. Definitivamente volvemos pronto.", estrellas: "⭐⭐⭐⭐⭐" },
            ].map((t, i) => (
              <motion.div
                key={i}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-2xl mb-3">{t.estrellas}</p>
                <p className="text-gray-600 italic mb-4">"{t.comentario}"</p>
                <p className="text-amber-700 font-bold">— {t.nombre}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Separador />

      {/* Contacto */}
      <section id="contacto" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-medium tracking-widest uppercase text-sm mb-3">Visítanos</p>
            <h2 className="text-4xl font-bold text-gray-800">Contacto y Ubicación</h2>
            <div className="w-16 h-1 bg-amber-600 mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">Encuéntranos</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <FaMapMarkerAlt className="text-amber-600 text-xl flex-shrink-0" />
                  <span>Av. Juárez 123, Centro, Apizaco, Tlaxcala</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <FaPhone className="text-amber-600 text-xl flex-shrink-0" />
                  <span>246 123 4567</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <FaClock className="text-amber-600 text-xl flex-shrink-0" />
                  <span>Lunes a Domingo: 8:00 AM - 10:00 PM</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <FaWhatsapp className="text-amber-600 text-xl flex-shrink-0" />
                  <span>246 123 4567</span>
                </div>
              </div>
              <a href="https://wa.me/522461234567" target="_blank"
                className="mt-8 inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition-all font-medium">
                <FaWhatsapp /> Reservar por WhatsApp
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg h-72">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.5!2d-98.1333!3d19.4167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzAwLjAiTiA5OMKwMDgnMDAuMCJX!5e0!3m2!1ses!2smx!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {imagenSeleccionada && (
        <motion.div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setImagenSeleccionada(null)}
        >
          <motion.img
            src={imagenSeleccionada}
            className="max-w-4xl max-h-screen rounded-xl shadow-2xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          />
          <button
            className="absolute top-6 right-6 text-white text-4xl hover:text-amber-400"
            onClick={() => setImagenSeleccionada(null)}
          >
            ✕
          </button>
        </motion.div>
      )}
      <Separador />

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <p className="text-xl font-bold mb-2">🍽️ <span className="text-amber-400">Casa</span> Briones</p>
        <p className="text-gray-400 text-sm">Sabores auténticos de México desde 1995</p>
        <p className="text-gray-600 text-xs mt-4">© 2026 Casa Briones. Todos los derechos reservados.</p>
      </footer>

      {/* WhatsApp flotante */}
      <motion.a
        href="https://wa.me/522461234567"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <FaWhatsapp className="text-2xl" />
      </motion.a>


    </div>
  )
}