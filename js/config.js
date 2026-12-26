tailwind.config = {
	darkMode: "class",
	theme: {
        extend: {
          keyframes: {
            'mun-pulse': { 
              '50%':  { opacity: '0.1' }
            },
            orbitSwirl: {
              '0%':   { transform: 'translateZ(25px) translate(0px, 0px) scale(1)' },
              '20%':  { transform: 'translateZ(25px) translate(12px, -3px) scale(0.96)' },
              '45%':  { transform: 'translateZ(25px) translate(0px, -6px) scale(0.92)' },
              '70%':  { transform: 'translateZ(25px) translate(-12px, -2px) scale(0.96)' },
              '90%':  { transform: 'translateZ(25px) translate(4px, 2px) scale(0.98)' },
              '100%': { transform: 'translateZ(25px) translate(0px, 0px) scale(1)' }
            },
            creamOrbitSwirl: {
              '0%':   { transform: 'scale(1) translateY(0) translateZ(8px) translateX(0px)' },
              '25%':  { transform: 'scale(0.97) translateY(-2px) translateZ(8px) translateX(8px)' },
              '50%':  { transform: 'scale(0.95) translateY(-4px) translateZ(8px) translateX(0px)' },
              '75%':  { transform: 'scale(0.97) translateY(-2px) translateZ(8px) translateX(-8px)' },
              '100%': { transform: 'scale(1) translateY(0) translateZ(8px) translateX(0px)' }
            },
            rise: {
              '0%':   { transform: 'translateY(10px) scale(1)', opacity: '0' },
              '50%':  { opacity: '0.75' },
              '100%': { transform: 'translateY(-45px) scale(1.9)', opacity: '0' }
            },
            marshDrop: {
              '0%':   { transform: 'translateY(-15px) scale(1.3)', opacity: '0' },
              '100%': { transform: 'translateY(0) scale(1)', opacity: '1' }
            }
          },
          animation: {
            'mun-pulse': 'mun-pulse 1.5s ease-in-out infinite',
            'orbit-swirl': 'orbitSwirl 1.8s ease-in-out',
            'cream-orbit-swirl': 'creamOrbitSwirl 1.8s ease-in-out',
            'rise': 'rise 2.5s infinite ease-in-out',
            'marsh-drop': 'marshDrop 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
            'stick-drop': 'marshDrop 0.4s ease-out forwards',
            'powder-drop': 'marshDrop 0.3s ease-out forwards'
          }
        }
      }
}, "dark" === localStorage.theme && document.documentElement.classList.add("dark")