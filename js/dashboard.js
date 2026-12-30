const LABELS = {
	today: {
		a: "Hari ini",
		b: "Sepanjang hari ini"
	},
	yesterday: {
		a: "Kemarin",
		b: "Hari kemarin"
	},
	seven_day: {
		a: "7 hari",
		b: "Selama 7 hari terakhir"
	},
	twentyeight_day: {
		a: "28 hari",
		b: "Selama 28 hari terakhir"
	},
	this_month: {
		a: "Bulan ini",
		b: "Selama bulan ini"
	},
	last_month: {
		a: "Bulan lalu",
		b: "Bulan lalu"
	},
	all_time: {
		a: "Semua waktu",
		b: "Semua waktu"
	}
},
ICONS = {
	peristiwa: {
		a: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><defs><style>.kls-1{fill:none;stroke:currentColor;stroke-miterlimit:10;stroke-width:1.85px}</style></defs><path d="M11.37 12.73 7.44 8.8a1.86 1.86 0 0 0-2.73.12 1.93 1.93 0 0 0 .19 2.57l5.82 5.82H8.91a2 2 0 0 0-1.39.58A2 2 0 0 0 7 19.27a2 2 0 0 0 2 2h7" class="kls-1"/><path d="M11.37 12.73 7.44 8.8l-.58-.58a1.93 1.93 0 0 1-.35-2.33 1.86 1.86 0 0 1 2.9-.36l4.3 4.3 2.33-2A1.74 1.74 0 0 1 18.4 8a16.84 16.84 0 0 1 4 6.54l.06.18" class="kls-1"/><path stroke="currentColor" d="M7.82 14.42a4.4 4.4 0 0 1-1.69.32A4.62 4.62 0 0 1 3.5 6.31a4.63 4.63 0 0 1 9.23.53 4.4 4.4 0 0 1-.32 1.68" class="kls-1"/></svg>`,
		b: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" class="flex-none w-full mt-auto text-blue-500 dark:text-blue-400" viewBox="0 0 145 36"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M0 35.993c.56-2.313 1.686-4.346 3.269-6.453 2.75-3.66 5.982-7.194 10.645-9.95.79-.468 2.926-2.094 4.065-1.162 2.073 1.698 2.825 4.138 4.267 6.064.29.387.384 1.134 1.04 1.099.46-.025.332-.564.488-.849.907-1.653 2.547-3.264 4.712-4.325 1.31-.642 4.431-2.184 6.092-1.335 1.92.981 2.422 2.596 3.142 4.02.34.67.854 1.315 1.252 1.974.307.508.457.587 1.009.098 1.815-1.61 4.99-3.137 7.737-1.419.77.482 1.253.974 2.335.528 1.072-.441 1.212-.11 1.677.62.52.815 1.172 3.205 2.833 1.988.234-.17 2.12-1.819 2.537-1.676 1.082.372 1.678 1.799 2.08 2.476.223.375.951 2.138 1.677 2.274.05.009 1.707-3.987 2.187-4.458.637-.627 1.374-1.221 2.08-1.815.216-.182 1.2-1.207 1.74-1.314.087-.017.225.215.297.237.199.059.28-.227.35-.362.259-.495.77-1.713.935-2.093 1.083-2.509 2.145-4.98 4.245-7.218 1.073-1.144 2.813-2.477 4.893-2.872 1.661-.315 3.381 1.366 4.075 2.1.847.896 1.602 2.013 2.696 2.796 1.142.816 1.138 2.392 1.932 3.365.105.129 1.35 1.175 1.4.932.21-1.003.797-1.848 2.102-2.44 1.795-.817 2.28.71 3.184 1.55 1.08 1.003 1.39.455 2.622-.313.403-.252 3.13-2.251 3.672-1.495 1.029 1.435.623 3.269 1.836 4.645.232.263.507.619.785.862.146.127.128-.45.128-.528 0-.395.478.326.499.354.418.573.838 1.172.838 1.815 0 .13-.094-.295.043-.39.748-.519 2.957 1.687 3.162 2.017.325.524.981 1.857 2.102 1.906.49.021.967-1.176 1.019-1.266.96-1.664 1.704-3.368 2.589-5.048.851-1.614 2.006-3.001 3.333-4.45.522-.57.624.358.743.674.115.307.345 1.351.7.529 1.192-2.76 2.042-5.574 3.121-8.352a25 25 0 0 1 .732-1.676c.158-.331.435.143.563.3 1.737 2.13 2.625 4.504 4.351 6.64.632.783.44.515.594-.222.34-1.617.715-3.401 1.55-4.944.385-.712 1.346.964 1.422 1.07.644.9 1.24 1.813 1.932 2.698.107.138 1.051 1.606 1.528 1.635.042.002.928-2.402 1.008-2.566.663-1.36 1.757-2.261 2.919-3.422.207-.206.388-.613.722-.764.47-.214.776-.23 1.072-.585.267-.32 3.147-3.984 3.619-3.894.338.065.255.192.382.348.136.169.605.226.817.376.773.545 1.624.654 1.624 1.502"/></svg>`
	},
	pendapatan: {
		a: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M14.293 1.293a1 1 0 0 1 1.414 0l8 8a1 1 0 0 1 0 1.414L18 16.414V19a3 3 0 0 1-3 3H5a5 5 0 0 1-5-5V8a4 4 0 0 1 4-4h7.586zM9.586 6H4a2 2 0 0 0-2 2v9a3 3 0 0 0 3 3h10a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2v-.5a1 1 0 0 1 2 0V8h2.586zm.828 2H15a3 3 0 0 1 3 3v2.586L21.586 10 15 3.414l-2.293 2.293z" clip-rule="evenodd"/></svg>`,
		b: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" class="flex-none w-full mt-auto text-blue-500 dark:text-blue-400" viewBox="0 0 64 24"><path stroke="currentColor" stroke-linecap="round" stroke-width=".96" d="M1 14.426c1.274.578 1.862 1.423 2.74.628.206-.188.485-.661.764-.59 1.971.495 3.671-.056 5.424.8.524.255.602-.668 1.015-1.207.12-.158.24-.332.448-.374.256-.051.475-.065.747-.078 2.028-.096 5.283.345 5.976.345.033 0 0-.06 0-.09 0-2.32 2.51-1.055 3.224.238.033.06.265.55.38.402.23-.295.669-.522.964-.743.904-.674 1.868-1.339 2.337-2.298.448-.918 2.453-1.239 2.603-1.354.4-.306.658-.765 1.064-1.079.437-.338.596.544.679.784.877 2.525.228 2.4 2.314 1.12.512-.314 4.16 3.296 4.636 3.866.12.145-.027-.133.027-.362.29-1.218 1.645-1.808 1.947-3.052.024-.101.177-1.455.299-1.449.376.019.836 1.826 1.14 1.387 1.089-1.57 1.95-3.037 4.202-1.268.166.13 2.21-2.678 2.744-1.974.129.17 1.178-1.007 1.453-1.161 2.15-1.203 4.208-2.684 4.949-2.684 1.838 0 2.545 5.041 5.976.066C60.632 2.007 60.368 2.842 63 1"/></svg>`
	},
	tayangan: {
		a: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 15v-4a2 2 0 0 1 2-2v0a2 2 0 0 1 2 2v4m6-6v6m0-3h-1.5c-2 0-2 3 0 3H17M7 13h4"/></svg>`,
		b: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" class="flex-none w-full text-blue-500 dark:text-blue-400" viewBox="0 0 81 34"><path stroke="currentColor" stroke-linecap="round" stroke-width="1.1" d="M1 33.392c.305-2.314.919-4.347 1.781-6.454 1.498-3.66 3.26-7.194 5.8-9.95.43-.468 1.594-2.094 2.215-1.161 1.129 1.697 1.539 4.137 2.324 6.063.158.387.21 1.135.567 1.099.25-.025.18-.564.266-.848.494-1.654 1.387-3.265 2.567-4.326.714-.641 2.414-2.184 3.32-1.335 1.045.981 1.319 2.596 1.71 4.02.186.67.466 1.315.683 1.974.167.508.249.587.55.098.989-1.61 2.718-3.137 4.215-1.419.42.482.683.974 1.272.529.585-.442.66-.11.914.619.283.815.639 3.205 1.544 1.988.127-.17 1.155-1.819 1.382-1.676.59.373.914 1.799 1.133 2.476.121.375.518 2.138.914 2.274.027.009.93-3.987 1.19-4.457.348-.627.75-1.222 1.134-1.815.118-.182.654-1.207.948-1.315.047-.017.123.215.162.237.108.059.153-.227.191-.362.14-.495.42-1.713.51-2.093.59-2.509 1.168-4.98 2.312-7.218.585-1.144 1.533-2.476 2.666-2.872.905-.315 1.842 1.367 2.22 2.1.462.896.873 2.014 1.469 2.796.622.816.62 2.392 1.052 3.365.058.129.736 1.175.764.932.113-1.003.434-1.848 1.145-2.44.978-.816 1.242.711 1.734 1.55.59 1.003.757.455 1.429-.313.22-.251 1.705-2.251 2-1.495.56 1.435.34 3.269 1 4.645.127.263.277.62.429.862.079.128.069-.45.069-.528 0-.395.26.326.272.355.228.572.457 1.171.457 1.814 0 .13-.052-.294.023-.389.408-.52 1.611 1.686 1.723 2.017.177.523.534 1.856 1.145 1.905.267.021.527-1.176.555-1.266.523-1.664.928-3.368 1.41-5.048.465-1.614 1.094-3.001 1.817-4.45.284-.57.34.358.404.674.063.307.188 1.351.382.529.65-2.76 1.112-5.574 1.7-8.352.119-.562.255-1.121.399-1.675.086-.332.237.142.306.299.947 2.13 1.43 4.504 2.371 6.64.345.783.24.515.324-.222.185-1.617.39-3.4.844-4.944.21-.712.734.964.775 1.07.351.9.675 1.813 1.053 2.699.058.137.573 1.605.832 1.634.023.002.506-2.402.55-2.566.36-1.36.957-2.26 1.59-3.421.113-.207.211-.614.393-.765.256-.214.423-.229.584-.584.146-.321 1.715-3.985 1.972-3.894.184.064.14.19.208.347.074.169.33.226.445.376.421.545.885.654.885 1.502"/></svg>`
	},
	ecpm: {
		a: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 48 48"><g data-name="Layer 2"><path fill="none" d="M0 0h48v48H0z" data-name="invisible box"/><g data-name="icons Q2"><path d="M26 19.4V14a2 2 0 0 0-4 0v5.4a5.1 5.1 0 0 0-3 4.6 5 5 0 0 0 10 0 5.1 5.1 0 0 0-3-4.6"/><path d="M24 2A22.1 22.1 0 0 0 2 24a21.6 21.6 0 0 0 6.3 15.4 1.9 1.9 0 0 0 2.8 0l3-3a2 2 0 0 0-2.8-2.8l-1.5 1.5A19.2 19.2 0 0 1 6.1 26H8a2 2 0 0 0 0-4H6.1a18.5 18.5 0 0 1 3.8-9.2l1.4 1.3a1.9 1.9 0 0 0 2.8 0 1.9 1.9 0 0 0 0-2.8l-1.3-1.4A18.5 18.5 0 0 1 22 6.1V8a2 2 0 0 0 4 0V6.1a18.5 18.5 0 0 1 9.2 3.8l-1.3 1.4a1.9 1.9 0 0 0 0 2.8 1.9 1.9 0 0 0 2.8 0l1.4-1.3a18.5 18.5 0 0 1 3.8 9.2H40a2 2 0 0 0 0 4h1.9a19.2 19.2 0 0 1-3.7 9.1l-1.5-1.5a2 2 0 1 0-2.8 2.8l3.1 3.1a2 2 0 0 0 2.7-.1A21.6 21.6 0 0 0 46 24 22.1 22.1 0 0 0 24 2"/></g></g></svg>`,
		b: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" class="flex-none w-full mt-auto text-blue-500 dark:text-blue-400" viewBox="0 0 57 19"><path stroke="currentColor" stroke-linecap="round" stroke-width=".8" d="M.5 17.918c.457-.901 1.72-2.202 3-1.84 1.6.45 2.142 1.84 3.056-.264 2.697-6.207 3.758.288 7.542-3.607C18.678 7.494 18.56-.942 20.5 1.463c5.646 6.997 2.847 8.248 4.105 11.41.823 2.07 3.797-8.278 4.71-6.677.686 1.202 3.419 6.676 4.79 6.676s1.015.789 2.5-1.015 4.052-.551 4.395.35c.343.902 2.734 3.404 4.105 1.15 1.097-1.803 4.186 1.167 4.605 2.72 1.754-.769 2.597-6.363 3.29-3.085 1.066-1.052 2.928 4.273 3.5.365"/></svg>`
	},
	dirilis: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 32 32"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".5" d="M28 5.25h-1.25V2a.75.75 0 0 0-1.5 0v3.25H6.75V2a.75.75 0 0 0-1.5 0v3.25H4A2.754 2.754 0 0 0 1.25 8v19.998A2.754 2.754 0 0 0 4 30.748h24a2.754 2.754 0 0 0 2.75-2.75V8A2.754 2.754 0 0 0 28 5.25M4 6.75h24c.69.001 1.249.56 1.25 1.25v3.25H2.75V8c.001-.69.56-1.249 1.25-1.25m24 22.498H4a1.25 1.25 0 0 1-1.25-1.25V12.75h26.5v15.248a1.25 1.25 0 0 1-1.25 1.25M19.939 17.02l-6.211 6.788-1.693-1.681a.75.75 0 1 0-1.057 1.067h0l2.247 2.23.016.007.006.013a.73.73 0 0 0 1.011-.013h0l.027-.011.005-.011.017-.012 6.737-7.365a.749.749 0 1 0-1.104-1.012v.001z"/></svg>`,
	kategori: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 512 512"><path fill="var(--ci-primary-color, currentColor)" d="M511.974 271.891a47.74 47.74 0 0 0-14.706-33.008L311.57 57.98a29.9 29.9 0 0 0-21.2-8.731h-33.142l217.754 212.6.092.088a15.907 15.907 0 0 1 .741 22.337l-156.4 173.355 21.953 21.356L499.447 305.85a47.75 47.75 0 0 0 12.527-33.959" class="ci-primary"/><path fill="var(--ci-primary-color, currentColor)" d="M426.9 283.161a23.92 23.92 0 0 0-5.231-24.742c-.106-.111-.2-.231-.306-.34L224.307 57.716l-.094-.094a31.8 31.8 0 0 0-22.628-9.373H60.194A44.244 44.244 0 0 0 16 92.443v141.1a32.12 32.12 0 0 0 10.045 23.28l210.32 200.2.077.073a23.82 23.82 0 0 0 16.409 6.508q.447 0 .9-.017a24.1 24.1 0 0 0 6.741-1.217 23.85 23.85 0 0 0 10.047-6.517l151.444-164.621a24 24 0 0 0 4.917-8.071M252.5 428.2 48.077 233.612 48 233.54V92.443a12.21 12.21 0 0 1 12.194-12.194h141.39l191.7 194.918Z" class="ci-primary"/><path fill="var(--ci-primary-color, currentColor)" d="M140 112a52 52 0 1 0 52 52 52.06 52.06 0 0 0-52-52m0 72a20 20 0 1 1 20-20 20.023 20.023 0 0 1-20 20" class="ci-primary"/></svg>`,
	rating: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 50 50"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M25 2C12.31 2 2 12.31 2 25s10.31 23 23 23 23-10.31 23-23S37.69 2 25 2m0 2c11.61 0 21 9.39 21 21s-9.39 21-21 21S4 36.61 4 25 13.39 4 25 4m-.172 13c-3.594 0-4.619 2.567-4.619 4.021 0 1.968 1.54 2.993 2.225 3.25-.856.342-2.739 1.284-2.739 3.936 0 2.224 1.37 4.791 5.39 4.791 1.54 0 5.22-.77 5.22-4.791 0-2.738-1.884-3.679-2.825-3.936.6-.256 2.14-1.282 2.14-3.25 0-.77-.257-4.021-4.792-4.021m-9.328.25c-.428 2.398-2.101 2.863-4.5 2.95v1.54l4 .01v11h2v-15.5zm9.414 1.46c2.31 0 2.652 1.627 2.652 2.397 0 .856-.427 2.567-2.566 2.567-2.652 0-2.823-2.139-2.822-2.567 0-.343.17-2.396 2.736-2.396M36 21v3h-3v2h3v3h2v-3h3v-2h-3v-3zm-11 4.299c2.567 0 3.252 2.312 3.252 2.996 0 1.454-1.113 3.078-3.252 3.078-1.626 0-3.338-.853-3.338-3.078 0-1.284.857-2.996 3.338-2.996"/></svg>`,
	diupdate: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 32 32"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".5" d="M28 5.25h-1.25V2a.75.75 0 0 0-1.5 0v3.25H6.75V2a.75.75 0 0 0-1.5 0v3.25H4A2.754 2.754 0 0 0 1.25 8v19.998A2.754 2.754 0 0 0 4 30.748h24a2.754 2.754 0 0 0 2.75-2.75V8A2.754 2.754 0 0 0 28 5.25M4 6.75h24c.69.001 1.249.56 1.25 1.25v3.25H2.75V8c.001-.69.56-1.249 1.25-1.25m24 22.498H4a1.25 1.25 0 0 1-1.25-1.25V12.75h26.5v15.248a1.25 1.25 0 0 1-1.25 1.25m-7.738-8.791H16.75v-3.512a.75.75 0 0 0-1.5 0v3.512h-3.513a.75.75 0 0 0 0 1.5v0h3.513v3.514a.75.75 0 0 0 1.5 0v0-3.514h3.512a.75.75 0 0 0 0-1.5"/></svg>`,
	versi: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 32 32"><path d="M16 24a1 1 0 0 1-.474-.12l-13-7 .948-1.76L16 21.864l12.526-6.744.948 1.76-13 7A1 1 0 0 1 16 24"/><path d="M16 30a1 1 0 0 1-.474-.12l-13-7 .948-1.76L16 27.864l12.526-6.744.948 1.76-13 7A1 1 0 0 1 16 30m0-12a1 1 0 0 1-.474-.12l-13-7a1 1 0 0 1 0-1.76l13-7a1 1 0 0 1 .948 0l13 7a1 1 0 0 1 0 1.76l-13 7A1 1 0 0 1 16 18M5.11 10 16 15.864 26.89 10 16 4.136Z"/><path d="M0 0h32v32H0z" data-name="&lt;Transparent Rectangle&gt;" style="fill:none"/></svg>`,
	android: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 1920 1920"><path fill-rule="evenodd" d="M535.056 9.512c25.75-17.28 60.987-10.39 78.38 15.586l94.304 141.061c59.859-25.976 123.782-44.61 191.885-50.597a671.3 671.3 0 0 1 314.085 48.226l92.385-138.577c17.167-26.09 52.178-32.979 78.267-15.699 25.976 17.28 32.979 52.404 15.699 78.267l-85.721 128.639c29.251 18.86 57.373 39.415 83.123 63.02 118.474 108.535 183.753 253.324 183.753 407.6v734.107c0 88.206-76.008 160.036-169.41 160.036h-169.409V1920h-112.94v-338.82H790.638V1920h-112.94v-338.82H508.29c-93.401 0-169.41-71.829-169.41-160.035V709.286c0-200.468 107.293-380.268 269.249-488.916L519.583 87.892c-17.393-25.863-10.39-60.987 15.473-78.38m424.427 216.392c-16.602 0-33.317.791-50.032 2.26-256.6 22.474-457.632 233.784-457.632 481.122v711.86c0 25.863 25.299 47.095 56.47 47.095h903.518c31.17 0 56.47-21.232 56.47-47.096V687.037c0-122.313-52.179-237.512-147.161-324.363-96.112-88.205-225.766-136.77-361.633-136.77M113 1298.832h112.94V734.133H113zm1581.156 0h112.94V734.133h-112.94zM734.168 474.394c-49.919 0-90.351 40.433-90.351 90.352 0 49.807 40.432 90.352 90.351 90.352 49.92 0 90.352-40.545 90.352-90.352 0-49.92-40.432-90.352-90.352-90.352m451.76 0c-49.92 0-90.353 40.433-90.353 90.352 0 49.807 40.433 90.352 90.352 90.352s90.352-40.545 90.352-90.352c0-49.92-40.432-90.352-90.352-90.352"/></svg>`,
	ukuran: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".4" d="M9 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V7h-3.5a.5.5 0 0 1-.5-.5V3h-5v1.5a.5.5 0 0 1-1 0zm11 3.528V19.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2h8.972a.5.5 0 0 1 .382.146l4 4a.5.5 0 0 1 .146.382m-4-2.82V6h2.293zM9 15.292V14.5a.5.5 0 1 1 1 0v.793l.146.146c.547.547.854 1.288.854 2.061a1.5 1.5 0 0 1-3 0c0-.773.307-1.514.854-2.06zM9 17.5a.5.5 0 1 0 1 0c0-.478-.179-.938-.5-1.29-.321.352-.5.812-.5 1.29m0-11a.5.5 0 0 1 1 0v2a.5.5 0 0 1-1 0zm0 4a.5.5 0 1 1 1 0v2a.5.5 0 1 1-1 0z"/></svg>`,
	download: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 15c0 2.828 0 4.243.879 5.121C4.757 21 6.172 21 9 21h6c2.828 0 4.243 0 5.121-.879C21 19.243 21 17.828 21 15M12 3v13m0 0 4-4.375M12 16l-4-4.375"/></svg>`,
	ulasan: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0m0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0m0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0m0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.8 9.8 0 0 1-2.555-.337A5.97 5.97 0 0 1 5.41 20.97a6 6 0 0 1-.474-.065 4.5 4.5 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25"/></svg>`,
	interaksi: `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="16" height="16" fill="currentColor" viewBox="0 0 485 485"><path d="M303.352 288.552c12.284 7.049 26.497 11.104 41.648 11.104 46.299 0 83.966-37.667 83.966-83.966S391.299 131.724 345 131.724c-1.026 0-2.042.041-3.059.078-8.594-34.742-27.889-66.241-55.295-89.835C255.212 14.904 215.03 0 173.5 0 77.832 0 0 77.832 0 173.5S77.832 347 173.5 347c27.81 0 54.381-6.386 78.977-18.979 19.167-9.815 36.531-23.318 50.875-39.469m95.614-72.863c0 29.757-24.209 53.966-53.966 53.966s-53.965-24.209-53.965-53.966 24.208-53.965 53.965-53.965 53.966 24.209 53.966 53.965M30 173.5C30 94.374 94.374 30 173.5 30c66.658 0 123.283 44.801 139.146 108.215-30.283 12.694-51.612 42.637-51.612 77.474 0 20.347 7.279 39.023 19.364 53.571C253.188 299.751 214.889 317 173.5 317 94.374 317 30 252.626 30 173.5"/><path d="m158.5 158.346-93.525.154.05 30 123.475-.204V65h-30zM345 330c-77.196 0-140 62.804-140 140v15h280v-15c0-77.196-62.804-140-140-140M236.019 455c6.666-48.679 45.302-87.311 93.981-93.978V430h30v-68.978c48.678 6.666 87.315 45.298 93.981 93.978z"/></svg>`,
	error: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 32 32"><path d="m29.83 20 .34-2-5.17-.85v-4.38l5.06-1.36-.51-1.93-4.83 1.29A9 9 0 0 0 20 5V2h-2v2.23a8.8 8.8 0 0 0-4 0V2h-2v3a9 9 0 0 0-4.71 5.82L2.46 9.48 2 11.41l5 1.36v4.38L1.84 18l.32 2L7 19.18a8.9 8.9 0 0 0 .82 3.57l-4.53 4.54 1.42 1.42 4.19-4.2a9 9 0 0 0 14.2 0l4.19 4.2 1.42-1.42-4.54-4.54a8.9 8.9 0 0 0 .83-3.57ZM15 25.92A7 7 0 0 1 9 19v-6h6ZM9.29 11a7 7 0 0 1 13.42 0ZM23 19a7 7 0 0 1-6 6.92V13h6Z"/><path d="M0 0h32v32H0z" style="fill:none"/></svg>`,
	anr: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 32 32"><path d="m29.415 21.666-6.335-6.335 6.334-6.334a2 2 0 0 0 .001-2.829l-.001-.002-3.58-3.58a2 2 0 0 0-2.829-.001l-.001.001L16.67 8.92l-6.335-6.335a2.004 2.004 0 0 0-2.828 0L2.585 7.506a2 2 0 0 0 0 2.829l6.334 6.334L2 23.59V30h6.41l6.92-6.92 6.335 6.337a2.01 2.01 0 0 0 2.83 0l4.92-4.922a2 2 0 0 0 0-2.829m-5.002-17.67 3.59 3.59-6.333 6.334-3.59-3.59ZM8 28H4v-3.591l6.33-6.329 3.676 3.678Zm15.08.004L4 8.92 8.922 4l3.788 3.787-2.252 2.253 1.415 1.414 2.251-2.252 4.13 4.13L16 15.582l1.416 1.414 2.252-2.252 4.13 4.13-2.252 2.251 1.414 1.415 2.252-2.251 2.79 2.791Z"/><path d="M0 0h32v32H0z" data-name="&lt;Transparent Rectangle&gt;" style="fill:none"/></svg>`
},
LTT = `- my-project/
  - src/
    - components/
      - Button.js
      - Header.js
    - styles/
      - main.css
    - index.js
  - public/
    - favicon.svg
  - package.json
  - README.md`;

const API = year => `https://script.google.com/macros/s/AKfycbxTj7WY21RLM8RO6biCeobN5BGAzRUgvfzGxvGJ-Scww6rsgXZWIbK0WSpMjhac5vxs/exec?tahun=${year}`;
const MONTHS = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const DAYS = ['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const HIJRAH = ['Muharram','Safar','Rabi’ul Awal','Rabi’ul Akhir','Jumadil Awal','Jumadil Akhir','Rajab','Sya’ban','Ramadhan','Syawal','Dzulka’dah','Dzulhijah'];

let admobData = {},
atmButton,
atmIcon,
atmText,
currentYear = new Date().getFullYear(),
currentMonth = new Date().getMonth(),
holidays = {};

function stat(t, a, e) {
	return `
			<div class="hover:${t} bg-white dark:bg-[#1e1f21] flex flex-col gap-0.5 items-start p-4 shadow-sm break-inside rounded-2xl">
				<div class="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-200 dark:text-gray-900">
					${ICONS[a.toLowerCase()].a}
				</div>
				<h3 class="font-medium mt-2 ${(a.toLowerCase() == "pendapatan" ? "blur-[3px] hover:blur-none" : "")}">${e}</h3>
				<p class="text-xs text-gray-400 mb-1">${a}</p>
				${ICONS[a.toLowerCase()].b}
			</div>`
}

function stik(a, e) {
	return `
			<div class="bg-white dark:bg-[#1e1f21] flex flex-col gap-0.5 items-center py-4">
				${ICONS[a.toLowerCase()]}
				<p class="text-xs text-gray-400 mt-2">${a}</p>
				<h3>${e}</h3>
			</div>`
}

function renderAdmobCard(t) {
	const a = admobData[t];
	document.getElementById("admob-date").textContent = a.date_range, document.getElementById("admob-label").textContent = LABELS[t].b, document.getElementById("admob-stats").innerHTML = stat("rotate-3", "Peristiwa", a.ad_requests) + stat("-rotate-3", "Pendapatan", a.earnings.split(",")[0]) + stat("-rotate-3", "Tayangan", a.ad_impressions) + stat("rotate-3", "eCPM", a.ecpm.split(",")[0]), document.querySelectorAll(".admob-btn").forEach(a => {
		const e = a.dataset.key === t;
		a.className = "admob-btn text-xs px-3 py-1 rounded-lg " + (e ? "bg-red-400 dark:bg-red-500 text-gray-50" : "bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10")
	})
}

function renderCards(t, k) {
	admobData = t;
	const e = new Date,
		s = `${String(e.getDate()).padStart(2,"0")}/${String(e.getMonth()+1).padStart(2,"0")}/${String(e.getFullYear())}`,
		n = Object.keys(t).map(t => `
			<button class="admob-btn" data-key="${t}" onclick="renderAdmobCard('${t}')">${LABELS[t].a||t}</button>`).join(""),
		r = `
			<div class="grid grid-cols-1 gap-1 mt-1">
				<div class="rotate-2 hover:rotate-0 flex items-start flex-row justify-between rounded-xl shadow-sm break-inside p-4 text-sm text-white bg-gradient-to-tr from-blue-700 via-violet-800 to-fuchsia-900">
					<div class="flex flex-col items-start gap-2">
						<span class="text-xs text-gray-400">Total Saldo</span>
						<h2 class="text-xl font-medium blur-[4px] hover:blur-none">${t.all_time.earnings.split(",")[0]}</h2>
						<p id="atm-text" class="text-lg font-mono tracking-wider leading-none my-7 md:my-5">•••• •••• •••• 506</p>
						<p class="text-xs text-white/80">Diperbarui pada ${s.replaceAll("/01/", " Jan ").replaceAll("/02/", " Feb ").replaceAll("/03/", " Mar ").replaceAll("/04/", " Apr ").replaceAll("/05/", " Mei ").replaceAll("/06/", " Jun ").replaceAll("/07/", " Jul ").replaceAll("/08/", " Agu ").replaceAll("/09/", " Sep ").replaceAll("/10/", " Okt ").replaceAll("/11/", " Nov ").replaceAll("/12/", " Des ")}, ${formatTime(k.last_update)}</p>
					</div>
					<div class="flex flex-col items-end gap-2">
						<div class="w-10 h-7 rounded-md mt-4 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600"></div>
						<div id="atm-toggle" onclick="toggleAtm()" class="text-[11px] text-white flex items-center justify-center w-7 h-7 rounded-full bg-white/20 dark:bg-white/20 backdrop-blur-md my-7 md:my-5 cursor-pointer">
							<i id="atm-icon" class="far fa-eye"></i>
						</div>
					</div>
				</div>
				<div class="hover:-rotate-2 bg-white dark:bg-[#1e1f21] shadow-sm break-inside rounded-2xl">
					<div class="flex items-center justify-start gap-1 p-4 border-2 border-dashed border-gray-300 dark:border-blue-100/20 rounded-2xl">
						<div class="flex flex-col w-full gap-0.5">
							<h3 id="admob-label"></h3>
							<p class="text-xs text-gray-400" id="admob-date"></p>
						</div>
						<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="flex-none text-gray-500" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.9 14.9 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.9 14.9 0 0 0-2.58 5.84m2.699 2.7-.311.06a15 15 0 0 1-2.448-2.448l.06-.312m-2.24 2.39a4.49 4.49 0 0 0-1.757 4.306 4.49 4.49 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"/></svg>
					</div>
				</div>
				<div id="admob-stats" class="grid grid-cols-2 gap-1"></div>
				<div class="bg-white dark:bg-[#1e1f21] flex flex-wrap gap-2 p-4 shadow-sm break-inside rounded-2xl">${n}</div>
			</div>
			<div id="videos" class="text-gray-400 dark:text-gray-500 my-4 text-center">
				<i class="fa fa-ellipsis-vertical"></i>
			</div>
			<div class="h-4 relative text-xs uppercase tracking-wider text-center leading-none">
				<div class="opacity-50 dark:opacity-100 h-8 w-52 -z-30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ml-0.5 bg-[#EF78BB] -rotate-2">&ensp;</div>
				<div class="text-black">code with me • <span class="text-sm font-medium leading-none">12:30 AM</span></div>
			</div>
			<div class="text-gray-400 dark:text-gray-500 my-4 text-center">
				<i class="fa fa-ellipsis-vertical"></i>
			</div>
			<div class="flex shadow-sm break-inside">
				<input id="yt-id" type="text" placeholder="Enter PlayListId / ChannelId / UserName" spellcheck="false" class="inline-flex items-center bg-white dark:bg-[#1e1f21] focus:ring-none focus:outline-none rounded-tl-2xl block w-full px-3 py-1.5 text-sm">
				<button id="yt-bt" class="w-10 block flex items-center justify-center bg-white dark:bg-[#1e1f21] focus:ring-none focus:outline-none rounded-tr-2xl text-sm">
					<i class="fa fa-magnifying-glass"></i>
				</button>
			</div>
			<div id="reels" class="grid grid-cols-1 shadow-sm break-inside rounded-b-2xl overflow-hidden" data-ycp_title="Reels · @bachors" data-ycp_channel="PLLZytswN8jaU"></div>
			<div class="text-gray-400 dark:text-gray-500 my-4 text-center">
				<i class="fa fa-ellipsis-vertical"></i>
			</div>
			<div class="h-4 relative text-xs uppercase tracking-wider text-center leading-none">
				<div class="opacity-50 dark:opacity-100 h-8 w-32 -z-30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ml-0.5 bg-[#F0E636] -rotate-3">&ensp;</div>
				<div class="text-black font-medium">Hue are you ?</div>
			</div>
			<div class="text-gray-400 dark:text-gray-500 mt-4 text-center">
				<i class="fa fa-code"></i>
			</div>`,
		d = `
			<div id="apps" class="text-gray-400 dark:text-gray-500 my-4 text-center">
				<i class="fa fa-ellipsis-vertical"></i>
			</div>
			<div class="h-4 relative text-xs uppercase tracking-wider text-center leading-none">
				<div class="opacity-50 dark:opacity-100 h-8 w-20 -z-30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ml-0.5 bg-[#AB87F0] -rotate-2">&ensp;</div>
				<div class="text-black font-medium">apps</div>
			</div>
			<div class="text-gray-400 dark:text-gray-500 my-4 text-center">
				<i class="fa fa-ellipsis-vertical"></i>
			</div>
			<div class="bg-white dark:bg-[#1e1f21] grid grid-cols-1 rounded-2xl overflow-hidden shadow-sm break-inside">
				<div class="overflow-hidden">
					<img alt="Placeholder" class="w-full max-w-full h-[10rem] object-cover" src="https://images.pexels.com/photos/5926389/pexels-photo-5926389.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2">
					<div class="bg-grid flex items-center gap-4 m-4">
						<svg class="flex-none w-10 h-10" width="40" height="40" viewBox="0 -2.5 161 161" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#a)"><path d="M73.4 154.4H52l-30.7.5q-5-.1-10-.5-.7 0-1.3-.2c-8.1-1.8-10.8-7.2-7-14.6q2.7-5.2 6.2-10a720 720 0 0 1 41.5-53.4l1.7-2a8 8 0 0 0 2.1-6c-.2-5.1.2-10.2.3-15.2l.5-38.8q.1-4.4.5-8.7.1-3.5 3.6-4.2a17 17 0 0 1 4-.6q15.2 0 30.3.2c5.7.2 7 1.5 7.5 7.3Q102 19 102.5 30l1.4 37c0 2.1 1.2 3.3 2.4 4.6q10.8 11.6 21.4 23.4 15.8 17.8 29.3 37.3 2.1 3 3 6.7c1.5 5-.3 9.2-5.2 11.3-3.4 1.4-7 2-10.7 2.7-10 1.7-20 1.5-29.9 1.4zm-62-10.4q4.6 2.1 9.8 1.8 14.2-.4 28.6-.4L73 145l17.2.5h28.6q13.8.4 27.5-1.4c7-.9 7.9-2.4 3.8-8q-8.7-11.9-17.5-23.5c-1.6-2-3.1-4-6.3-3.4q-1.1 0-2.2-.5l-10.7-3q-9.6-2.9-18.8 1-2.2.7-4.3 1.8a35 35 0 0 1-23 3q-7.5-1.3-15-3.4a20 20 0 0 0-21.8 7.3L17 134.7c-2 2.9-3.5 6-5.5 9.3M60.9 7.8l.7 16.8q.7 19.7 1.9 39.4a21 21 0 0 1-5 15.5l-2.3 3-13.4 16.8-1.5 2.3q6.8-1.3 13.7.4a108 108 0 0 0 13.2 2.8c6.1.8 12.3.8 18-2.4q3.5-1.6 7.1-3 9.7-3.9 19.9-1.5l8.2 2.2q-5.8-7.5-12-14.2-5.6-6.4-11.5-12.3-2.7-2.4-2.9-5.8l-.6-18.1-.7-35.7q-.1-3-.5-6.2z" fill="currentColor"/></g><defs><clipPath id="a"><path fill="#fff" d="M.6.3h160.1v154.9H.6z"/></clipPath></defs></svg>
						<div class="flex flex-col items-start w-full">
							<h3 class="text-lg font-medium">Google Play</h3>
							<p class="text-gray-400">Statistik Aplikasi</p>
						</div>
						<div class="flex items-center gap-1">
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" aria-hidden="true" class="-mt-1 fill-amber-500" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382z" clip-rule="evenodd"/></svg>
							<h3 class="font-medium text-xl">${k.apl_rating.replace(" ★", "")}</h3>
							<span class="text-xs mt-1.5 text-gray-500">/5</span>
						</div>
					</div>
				</div>
				<div class="overflow-hidden rounded-b-2xl border-t-[1px] border-gray-200 dark:border-transparent bg-gray-200 dark:bg-[#131313] grid grid-cols-3 gap-[1px]">${stik("Dirilis","10/08/2021")}${stik("Kategori","Hiburan")}${stik("Rating",k.apl_konten)}${stik("Diupdate",k.apl_update)}${stik("Versi",k.apl_versi)}${stik("Android",k.apl_os)}${stik("Ukuran",k.apl_size)}${stik("Download",k.apl_download)}${stik("Ulasan",k.apl_ulasan)}${stik("Interaksi",k.apl_interaksi)}${stik("Error",k.apl_error)}${stik("ANR",k.apl_anr)}</div>
			</div>`;
	document.getElementById("cards").innerHTML = d + r, renderAdmobCard("seven_day");
	youtube();
	document.getElementById("yt-bt").addEventListener("click",function(){
		var ytId = document.getElementById("yt-id").value.trim();
		if(ytId != ""){
			document.getElementById("reels").dataset.ycp_channel = ytId;
			document.getElementById("reels").dataset.ycp_title = ytId;
			youtube();
		}
	});
}

function updateAtmIcon() {
	atmIcon.className = atmButton.classList.contains("norek") ? "far fa-eye-slash" : "far fa-eye"
}

function updateAtmText() {
	atmText.textContent = atmButton.classList.contains("norek") ? "4180 0100 0414 506" : "•••• •••• •••• 506"
}

function toggleAtm() {
	atmButton = document.getElementById('atm-toggle'),
	atmIcon = document.getElementById('atm-icon'),
	atmText = document.getElementById('atm-text');
	atmButton.classList.toggle("norek");
	updateAtmIcon(), updateAtmText()
}

function youtube() {
	if(window.location.hostname.includes("bachors.id")){
		const apikey = "AIzaSyDP4jj5m879TbJlaP4HFdshQg8oFkJnJME";
		ycp("#reels", { apikey: apikey, playlist: 5, autoplay: true, related: false });
	}
}

async function fetchData() {
	try {
		let t = await fetch("https://script.google.com/macros/s/AKfycbxWqv8sfrNtuqkJ281wRBkiftm_6e7zcAe-oTKzrWs3grLG858sBsYQ2_cpJhBxnHZuQQ/exec", {
			method: "POST",
			body: new URLSearchParams({
				username: "bachors"
			})
		});
		if (!t.ok) throw Error(`HTTP ${t.status}`);
		let a = await t.json();
		let jam = parseInt(a.last_update.split(":")[0]) + 1;
		if(jam === 25){
			jam = 1;
		}
		localStorage.tanggal = a.data.today.date_range;
		localStorage.jam = jam;
		localStorage.google = JSON.stringify(a);
		renderCards(a.data, a);
	} catch (t) {}
}

document.getElementById('kalender-tahun').textContent = currentYear;

buildMonthSelect();

function formatTime(t) {
	let [a, e] = t.split(":").map(Number), s = a >= 12 ? "PM" : "AM";
	return 0 == (a %= 12) && (a = 12), `${String(a).padStart(2,"0")}:${String(e).padStart(2,"0")} ${s}`
}

function cekData(){
	const e = new Date,
		  s = `${String(e.getDate()).padStart(2,"0")}/${String(e.getMonth()+1).padStart(2,"0")}/${String(e.getFullYear())}`,
		  w = e.getHours();
	if(localStorage.tanggal === s){
		if((w - localStorage.jam) >= 4){
			fetchData();
		}else{
			renderCards(JSON.parse(localStorage.google).data, JSON.parse(localStorage.google));
		}
	}else{
		fetchData();
	}
}

cekData();

document.querySelectorAll('button[command="show-modal"]').forEach(e=>{
	e.addEventListener("click", function() {
		let title = document.getElementById(e.getAttribute("commandfor") + '-title').textContent;
		if(e.getAttribute("commandfor") === "cdn"){
			title = "CDN";
		}
		document.title = title + " | Bachors";
		document.querySelector('html').style.overflow = 'hidden';
		history.pushState('', document.title, window.location.pathname + '#' + e.getAttribute("commandfor"));
		return false;
	});
});

function pasaran(M,B,L){var S=new Date(70,0,2),P=new Date(M,B-1,L),V=(P.getTime()-S.getTime()+86400000)/432000000,D=Math.round(10*(V-Math.floor(V)))/2;var w=["Wage","Kliwon","Legi","Pahing","Pon"][D];return tanggalJawa(P)+' '+w}

function tanggalJawa(a){var n,e=new Intl.DateTimeFormat("en-u-ca-islamic-civil",{day:"numeric",month:"numeric",year:"numeric"}).formatToParts(a);return n="day",parseInt(e.find(function(a){return a.type===n}).value,10)}

document.querySelectorAll('button[command="close"]').forEach(e=>{
	e.addEventListener("click", function() {
		document.title = "Ican | Bachors";
		document.querySelector('html').style.overflowY = 'scroll';
		document.querySelector('html').style.overflowX = 'hidden';
		history.pushState('', document.title, window.location.pathname);
		return false;
	});
});

window.addEventListener('popstate', (e) => {
	document.title = "Ican | Bachors";
	document.querySelector('html').style.overflowY = 'scroll';
	document.querySelector('html').style.overflowX = 'hidden';
	history.pushState('', document.title, window.location.pathname);
	const id = window.location.hash.slice(1);
	document.querySelectorAll('dialog[open]').forEach((d) => {
		if (d.id !== id) d.close();
	});
});

document.querySelectorAll('dialog').forEach((d) => {
  	d.addEventListener('close', () => {
		document.getElementById('stormpassage').contentWindow.postMessage({ aksi: 'klik' }, window.location.origin);
		document.title = "Ican | Bachors";
		document.querySelector('html').style.overflowY = 'scroll';
		document.querySelector('html').style.overflowX = 'hidden';
		history.pushState('', document.title, window.location.pathname);
	});
});

function spilit(s){
	const a = s.split(/\r?\n/).filter(line => line.trim() !== '');
	return a;
}

function buildMonthSelect() {
    const sel = document.getElementById('kalender-bulan');
    sel.innerHTML = MONTHS.map((m, i) => `<option class="font-medium" value="${i}" ${i===currentMonth?'selected':''}>${m}</option>`).join('');
}

async function loadHolidays() {
	try {
		const res = await fetch(API(currentYear));
        const json = await res.json();
        holidays = json[currentYear] || {};
        renderKalender();
		if(currentYear === new Date().getFullYear()){
			localStorage.kalender = JSON.stringify(json);
		}
	} catch (e) {
		alert('Gagal memuat data. Silakan coba lagi.');
	}
}

function openModalFromHash() {
  	const id = window.location.hash.slice(1);
  	if (!id) return;

	if(document.getElementById(id + '-title')){
		let title = document.getElementById(id + '-title').textContent;
		if(id === "cdn"){
			title = "CDN";
		}
		document.title = title + " | Bachors";
	}

  	const el = document.getElementById(id);
	if(id === "privacy-policy"){
		el.showModal();
		document.querySelector('html').style.overflow = 'hidden';
	}else if(id === "cdn"){
		el.showModal();
		document.querySelector('html').style.overflow = 'hidden';
		switchTab('frontend', document.getElementById('tab-btn-frontend')),runFrontend();
	}else if(id === "editor"){
		switchTab('skulpt', document.getElementById('tab-btn-skulpt')),clearFrontend();
	}else if(id === "terminal"){
		switchTab('terminal', document.getElementById('tab-btn-terminal')),clearFrontend();
	}else if(id === "front-end"){
		switchTab('frontend', document.getElementById('tab-btn-frontend')),runFrontend();
	}else{
		if (el && typeof el.showModal === 'function') {
			el.showModal();
			document.querySelector('html').style.overflow = 'hidden';
			setTimeout(greet, 200);
			if(id === "low-poly"){
				asu();
			}
			if(id === "emoji-art"){
				setTimeout(emoart_sample, 100);
			}
		}
	}
}

window.addEventListener('DOMContentLoaded', openModalFromHash);

async function shareContent() {
	
	const id = window.location.hash.slice(1);
  	if (!id) return;

	const shareData = {
		title: document.title,
		text: document.getElementById(id + '-title').textContent,
		url: 'https://bachors.id/#' + id
	};

	try {
		if (navigator.share) {
			await navigator.share(shareData);
		} else {
      		alert('URL has been copied.');
			navigator.clipboard.writeText(shareData.url);
		}
	} catch (error) {
		console.error('Error sharing:', error);
	}
}

function hapusSemuaId(e){const r=(new DOMParser).parseFromString(e,"text/html");return r.querySelectorAll("[id]").forEach(e=>e.removeAttribute("id")),r.body.innerHTML}document.querySelectorAll(".apik").forEach(e=>{const l=e.querySelector("i"),o=e.querySelector("h3");[l,o].forEach(o=>{o.addEventListener("click",function(){e.querySelectorAll(".apid").forEach(e=>{e.classList.toggle("hidden")});const o=l.classList.toggle("fa-folder-open");return l.classList.toggle("fa-folder",!o),!1})})});const ican_css=e=>`<link rel="stylesheet" href="${e}">`,ican_script=e=>`<script src="${e}"><\/script>`,ican_cd="https://cdn.jsdelivr.net/npm/",ican_D=[];function ican_font(e,n,i,o,c,t="",a="Icon font · CSS",s="Interface"){ican_D.push({name:e,site:n,install:ican_css(i),url:i,names:c.split(" "),make:e=>`<i class="${t?t+" ":""}${o}${e}"></i>`,note:a,group:s})}function ican_special(e,n,i,o,c,t,a="Interface"){ican_D.push({name:e,site:n,install:i,names:o.split(" ").filter(Boolean),make:c,note:t,group:a})}ican_font("Linearicons","https://linearicons.com/free","https://cdn.linearicons.com/free/1.0.0/icon-font.min.css","lnr-","home user magnifier cog envelope heart star earth camera diamond","lnr"),ican_special("Feather","https://feathericons.com/",ican_script(ican_cd+"feather-icons@4.29.2/dist/feather.min.js")+"\n<script>feather.replace();<\/script>","home user search settings mail heart star globe camera anchor",e=>`<i data-feather="${e}"></i>`,"SVG via JavaScript"),ican_special("Lucide","https://lucide.dev/icons/",ican_script(ican_cd+"lucide@1.90.0/dist/umd/lucide.min.js")+"\n<script>lucide.createIcons();<\/script>","house user search settings mail heart star globe camera crown",e=>`<i data-lucide="${e}"></i>`,"SVG via JavaScript"),ican_special("Tabler Icons","https://tabler.io/icons",ican_script(ican_cd+"iconify-icon@3.0.5/dist/iconify-icon.min.js"),"home user search settings mail heart star world camera crown",e=>`<iconify-icon icon="tabler:${e}"></iconify-icon>`,"SVG via Iconify; avoids conflict with Themify"),ican_special("Solar Icons","https://solar-icons.gitlab.io/i/icons-list#common",ican_script(ican_cd+"iconify-icon@3.0.5/dist/iconify-icon.min.js"),"home-2-linear user-linear magnifer-linear settings-linear letter-linear heart-linear star-linear globe-linear camera-linear crown-linear",e=>`<iconify-icon icon="solar:${e}"></iconify-icon>`,"SVG via Iconify"),ican_special("Iconsax","https://iconsax.gitlab.io/i/view/",ican_css("https://iconsax.gitlab.io/i/icons.css"),"home-1 users search-status-1 group setting-2 mail mail-notif login logout-2 add-circle",e=>`<i class="iconsax" icon-name="${e}"></i>`,"Third-party CSS port"),ican_font("Themify","https://themify.me/themify-icons",ican_cd+"lt-themify-icons@1.1.0/themify-icons.css","ti-","home user search settings email heart star world camera crown"),ican_font("Phosphor","https://phosphoricons.com/",ican_cd+"@phosphor-icons/web@2.1.2/src/regular/style.css","ph-","house user magnifying-glass gear envelope heart star globe camera crown","ph"),ican_font("Remix Icon","https://remixicon.com/",ican_cd+"remixicon@4.9.1/fonts/remixicon.css","ri-","home-3-line user-line search-line settings-3-line mail-line heart-line star-line globe-line camera-line vip-crown-line"),ican_font("Font Awesome Free","https://fontawesome.com/search?m=free",ican_cd+"@fortawesome/fontawesome-free@7.3.1/css/all.min.css","fa-","house user magnifying-glass gear envelope heart star globe camera crown","fa-solid"),ican_font("Unicons","https://iconscout.com/unicons/free-line-icons",ican_cd+"@iconscout/unicons@4.2.0/css/line.css","uil-","estate user search cog envelope heart star globe camera lock","uil"),ican_font("Uicons","https://www.flaticon.com/icon-fonts-most-downloaded",ican_cd+"@flaticon/flaticon-uicons@3.3.1/css/regular/rounded.css","fi-rr-","home user search settings envelope heart star globe camera crown","fi","Check Flaticon attribution terms"),ican_font("Bootstrap Icons","https://icons.getbootstrap.com/",ican_cd+"bootstrap-icons@1.13.2/font/bootstrap-icons.min.css","bi-","house person search gear envelope heart star globe camera gem","bi"),ican_font("Boxicons","https://boxicons.com/icons?free=true",ican_cd+"boxicons@2.1.4/css/boxicons.min.css","bx-","home user search cog envelope heart star globe camera crown","bx"),ican_font("IcoFont","https://icofont.com/icons","https://file.garden/ZpA9El5gR2LIe6l8/icofont.css","icofont-","bird-wings skull-danger swirl woman-bird elk panther electron gym-alt-2","","Third-party hosted CSS"),ican_special("Ionicons","https://ionic.io/ionicons",`<script type="module" src="${ican_cd}ionicons@8.1.1/dist/ionicons/ionicons.esm.js"><\/script>`,"home-outline person-outline search-outline settings-outline mail-outline heart-outline star-outline globe-outline camera-outline diamond-outline",e=>`<ion-icon name="${e}"></ion-icon>`,"Web component · JavaScript"),ican_font("Material Design Iconic Font","https://zavoloklom.dev/material-design-iconic-font/icons.html","https://cdnjs.cloudflare.com/ajax/libs/material-design-iconic-font/2.2.0/css/material-design-iconic-font.min.css","zmdi-","home account search settings email favorite star globe camera lock","zmdi"),ican_font("Material Design Icons","https://pictogrammers.com/library/mdi/",ican_cd+"@mdi/font@7.4.47/css/materialdesignicons.min.css","mdi-","home account magnify cog email heart star earth camera crown","mdi");for(const[e,n,i]of[["Google Material Icons","Material+Icons","material-icons"],["Google Material Symbols","Material+Symbols+Outlined","material-symbols-outlined"]])ican_special(e,"https://fonts.google.com/icons",ican_css("https://fonts.googleapis.com/css2?family="+n),"home person search settings mail favorite star public photo_camera key",e=>`<span class="${i}">${e}</span>`,"Ligature icon font · CSS");ican_font("RPG Awesome","https://nagoshiashumari.github.io/Rpg-Awesome/","https://cdnjs.cloudflare.com/ajax/libs/rpg-awesome/0.2.0/css/rpg-awesome.min.css","ra-","sword bottle-vapors key fizzing-flask pills syringe rune-stone dead-tree","ra","CSS font","Fantasy"),ican_font("Game Icons / Gameicons Font","https://seiyria.com/gameicons-font/","https://file.garden/ZpA9El5gR2LIe6l8/game_icons.css","game-icon-","anchor evil-bat fanged-skull life-support frostfire fireflake dragon-head power-ring","game-icon","Third-party hosted CSS","Fantasy"),ican_special("Game-icons.net","https://game-icons.net/",ican_script(ican_cd+"iconify-icon@3.0.5/dist/iconify-icon.min.js"),"anchor bat skull-crack sword-wound dragon-head wolf-head fire snowflake-1 castle heart-bottle",e=>`<iconify-icon icon="game-icons:${e}"></iconify-icon>`,"SVG via Iconify. Check the CC BY attribution of each icon","Fantasy"),ican_font("Weather Icons","https://erikflowers.github.io/weather-icons/","https://cdnjs.cloudflare.com/ajax/libs/weather-icons/2.0.12/css/weather-icons.min.css","wi-","day-sunny night-clear cloud rain snow thunderstorm fog day-cloudy snowflake-cold strong-wind","wi","CSS font","Nature"),ican_font("Devicon","https://devicon.dev/",ican_cd+"devicon@2.18.0/devicon.min.css","devicon-","html5-plain css3-plain javascript-plain github-original python-plain linux-plain",""),ican_special("Simple Icons","https://simpleicons.org/",ican_script(ican_cd+"iconify-icon@3.0.5/dist/iconify-icon.min.js"),"github discord instagram pinterest tumblr spotify youtube reddit",e=>`<iconify-icon icon="simple-icons:${e}"></iconify-icon>`,"SVG via Iconify"),ican_special("Iconify","https://icon-sets.iconify.design/",ican_script(ican_cd+"iconify-icon@3.0.5/dist/iconify-icon.min.js"),"moon-waning-crescent flower butterfly candle feather",e=>`<iconify-icon icon="mdi:${e}"></iconify-icon>`,"SVG via Iconify");const ican_categories=[["Linear & minimalist",["Linearicons","Feather","Lucide","Tabler Icons","Solar Icons","Iconsax"]],["General purpose",["Themify","Phosphor","Remix Icon","Font Awesome Free","Unicons","Uicons","Bootstrap Icons","Boxicons","IcoFont","Ionicons"]],["Material Design",["Google Material Icons","Google Material Symbols","Material Design Iconic Font","Material Design Icons"]],["Fantasy & RPG",["RPG Awesome","Game Icons / Gameicons Font","Game-icons.net"]],["Weather & nature",["Weather Icons","Meteocons"]],["Brands & technology",["Simple Icons","Font Awesome Brands","Devicon"]],["Customizable",["Iconify"]]];for(const[e,n]of ican_categories)for(const i of ican_D)n.includes(i.name)&&(i.group=e);ican_D.sort((e,n)=>ican_categories.findIndex(n=>n[0]===e.group)-ican_categories.findIndex(e=>e[0]===n.group)||e.name.localeCompare(n.name));const ican_loaded=new Set;for(const e of ican_D)for(const n of e.install.matchAll(/<(link|script)\b[^>]*(?:href|src)="([^"]+)"[^>]*>/g)){const[,e,i]=n;if(!i.startsWith("https:")||ican_loaded.has(i))continue;ican_loaded.add(i);const o=document.createElement(e);"link"===e?(o.rel="stylesheet",o.href=i):(o.src=i,n[0].includes('type="module"')&&(o.type="module"),o.onload=ican_refreshSVG),document.head.append(o)}function ican_refreshSVG(){window.feather?.replace(),window.lucide?.createIcons()}const ican_cards=document.querySelector("#ican_cards"),ican_search=document.querySelector("#ican_search");let ican_selected="All";const ican_btnClass="absolute right-0 text-xs px-1.5 py-0.5 flex items-center justify-center gap-1.5 underline underline-offset-4",ican_tileClass="bg-gray-50 dark:bg-[#2e3034] min-w-0 flex flex-col items-center gap-2.5 px-2 py-3 border border-gray-200 dark:border-white/10 rounded-md cursor-pointer hover:border-sky-500 dark:hover:border-sky-300 focus-visible:border-sky-500 dark:focus-visible:border-sky-300 focus-visible:outline-none",ican_glyphClass="grid place-items-center text-sky-500 dark:text-sky-300 text-[length:var(--ican-size)] h-[calc(var(--ican-size)+8px)] [&_svg]:w-[var(--ican-size)] [&_svg]:h-[var(--ican-size)] [&_ion-icon]:w-[var(--ican-size)] [&_ion-icon]:h-[var(--ican-size)] [&_iconify-icon]:text-[length:var(--ican-size)] [&>span]:text-[length:var(--ican-size)] [&>span]:text-accent";function ican_copy(e){const n=()=>{const e=document.querySelector("#ican_toast");e.textContent="Code copied",e.classList.remove("hidden"),clearTimeout(window.ican_toastTimer),window.ican_toastTimer=setTimeout(()=>{e.classList.add("hidden")},1600)},i=()=>{const i=document.createElement("textarea");i.value=e,document.body.append(i),i.select();const o=document.execCommand("copy");i.remove(),o?n():window.prompt("Copy the code:",e)};navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(e).then(n,i):i()}function ican_node(e,n,i){const o=document.createElement(e);return n&&(o.textContent=n),i&&(o.className=i),o}function ican_btn(e,n){const i=ican_node("button",e,ican_btnClass);return i.onclick=n,i}function ican_render(){ican_cards.replaceChildren();const e=ican_search.value.toLowerCase().trim();let n=0;for(const i of ican_D){if("All"!==ican_selected&&ican_selected!==i.name&&ican_selected!==i.group)continue;const o=(i.name+" "+i.group+" "+i.note).toLowerCase().includes(e),c=i.names.filter(n=>o||n.includes(e));if(!o&&!c.length)continue;n++;const t=ican_node("details","","min-w-0 border border-gray-200 dark:border-white/10 rounded-xl p-4"),a=ican_node("summary","","relative m-0 cursor-pointer"),s=ican_node("div","","relative flex justify-between items-center mt-3"),r=ican_node("div");t.open=1===n,a.append(ican_node("span",i.name,"absolute top-0 left-4"),ican_node("span",i.group,"text-gray-400 absolute top-0 right-0")),r.append(ican_node("span",i.note,"text-gray-400"));const l=ican_node("a","Catalog ↗","absolute right-0 text-xs px-1.5 py-0.5 flex items-center justify-center gap-1.5 underline underline-offset-4");l.href=i.site,l.target="_blank",l.rel="noopener",s.append(r,l),t.append(a,s);const d=ican_node("div","","grid gap-1.5 mt-1.5 mb-4 grid-cols-[repeat(auto-fit,minmax(min(100%,130px),1fr))]");for(const e of c){const n=i.make(e),o=ican_node("button","",ican_tileClass);o.onclick=()=>ican_copy(n),o.title=n;const c=ican_node("div","",ican_glyphClass);c.innerHTML=n,o.append(c,ican_node("code",n,"font-mono text-[10px] leading-normal text-center text-muted [overflow-wrap:anywhere] whitespace-normal")),d.append(o)}if(c.length&&t.append(d),i.install){const e=ican_node("pre","","font-mono w-full bg-[#131313] rounded-lg px-3 py-2 text-xs overflow-hidden select-all cursor-pointer whitespace-pre-wrap break-words hljs hljs-string"),n=ican_node("div","","relative flex justify-between items-center mb-1.5");e.textContent=i.install,n.append(ican_node("span","Installation","text-gray-400"),ican_btn("Copy ⧉",()=>ican_copy(i.install))),t.append(n,e)}else t.append(ican_node("p","Open the original catalog to download the SVGs.","my-4 text-gray-400"));ican_cards.append(t)}ican_refreshSVG()}ican_search.oninput=ican_render,document.querySelector("#ican_size").oninput=e=>{document.documentElement.style.setProperty("--ican-size",e.target.value+"px")},ican_render();

function scrollKe(id) {
    const elemen = document.getElementById(id);
    if (elemen) {
      	elemen.scrollIntoView({ behavior: "smooth" });
    }
}

const agy_configForm = document.getElementById('agy_config-form');
const agy_jsonOutput = document.getElementById('agy_json-config');

function agy_syncSettingsJson() {
  if (!agy_configForm || !agy_jsonOutput) return;
  const data = new FormData(agy_configForm);
  const config = {
    toolPermission: data.get('toolPermission'),
    agentMode: data.get('agentMode'),
    allowNonWorkspaceAccess: data.has('allowNonWorkspaceAccess'),
  };
  agy_jsonOutput.textContent = JSON.stringify(config, null, 2);
}

agy_configForm?.addEventListener('change', agy_syncSettingsJson);
agy_syncSettingsJson();

const java_mug=document.getElementById("java_mug"),java_drink=document.getElementById("java_drink"),java_whippedCream=document.getElementById("java_whipped_cream"),java_toppings=document.getElementById("java_toppings"),java_steam=document.getElementById("java_steam"),java_statusText=document.getElementById("java_status_text"),java_selectionInfo=document.getElementById("java_selection_info"),java_drinkBtns=document.querySelectorAll(".java_drink_btn"),java_btnCream=document.getElementById("java_btn_cream"),java_btnMarsh=document.getElementById("java_btn_marsh"),java_btnCinnStick=document.getElementById("java_btn_cinn_stick"),java_btnCinnPowder=document.getElementById("java_btn_cinn_powder"),java_prepareBtn=document.getElementById("java_prepare_btn"),java_creamHiddenClasses=["opacity-0","[transform:scale(0.4)_translateY(15px)_translateZ(8px)]"],java_creamActiveClasses=["opacity-100","[transform:scale(1)_translateY(0)_translateZ(8px)]"],java_drinkEmptyClasses=["opacity-0","translate-y-[15px]"];let java_currentDrink=null,java_addedToppings=[],java_isSpinning=!1,java_isOrderCompleted=!1,java_marshTimeouts=[];function java_selectDrink(a,e){java_isOrderCompleted||java_isSpinning||(java_currentDrink=e,java_drink.classList.remove(...java_drinkEmptyClasses),java_drink.style.background=a,java_btnCream.disabled=!1,java_btnMarsh.disabled=!1,java_btnCinnStick.disabled=!1,java_btnCinnPowder.disabled=!1,java_prepareBtn.disabled=!1,java_updateStatusText())}function java_addCream(){!java_currentDrink||java_isOrderCompleted||java_isSpinning||(java_whippedCream.classList.remove(...java_creamHiddenClasses),java_whippedCream.classList.add(...java_creamActiveClasses),java_addedToppings.includes("Whipped Cream")||java_addedToppings.push("Whipped Cream"),java_updateStatusText())}function java_addMarshmallows(){if(!java_currentDrink||java_isOrderCompleted||java_isSpinning)return;[{left:16,top:12,rot:-15},{left:46,top:4,rot:10},{left:82,top:8,rot:-8},{left:96,top:18,rot:22},{left:62,top:19,rot:-12},{left:30,top:21,rot:16}].sort(()=>Math.random()-.5).forEach((a,e)=>{const t=setTimeout(()=>{if(java_isOrderCompleted&&!java_isSpinning)return;const e=document.createElement("div");e.className="absolute w-[22px] h-[17px] bg-[linear-gradient(135deg,#ffffff_35%,#fbcfe8_75%,#f472b6_100%)] rounded-[7px] shadow-[inset_-2px_-3px_5px_rgba(219,39,119,0.35),inset_2px_2px_4px_rgba(255,255,255,0.9),0_4px_6px_rgba(0,0,0,0.45)] animate-marsh-drop",e.style.left=a.left+(6*Math.random()-3)+"px",e.style.top=a.top+(4*Math.random()-2)+"px",e.style.rotate=a.rot+"deg",java_toppings.appendChild(e)},150*e);java_marshTimeouts.push(t)}),java_addedToppings.includes("Marshmallows")||java_addedToppings.push("Marshmallows"),java_updateStatusText()}function java_addCinnamonStick(){if(java_currentDrink&&!java_isOrderCompleted&&!java_isSpinning){for(let a=0;a<2;a++){const e=document.createElement("div");e.className="absolute w-12 h-[7px] bg-[linear-gradient(90deg,#92400e,#78350f,#451a03)] rounded shadow-[0_3px_5px_rgba(0,0,0,0.5)] animate-stick-drop",e.style.left=24+38*a+"px",e.style.top=10+7*a+"px",e.style.rotate=(0===a?-24:18)+"deg",java_toppings.appendChild(e)}java_addedToppings.includes("Cinnamon Stick")||java_addedToppings.push("Cinnamon Stick"),java_updateStatusText()}}function java_addCinnamonPowder(){if(java_currentDrink&&!java_isOrderCompleted&&!java_isSpinning){for(let a=0;a<30;a++){const a=document.createElement("div");a.className="absolute w-[3.5px] h-[3.5px] bg-[#78350f] rounded-full opacity-90 animate-powder-drop",a.style.left=98*Math.random()+16+"px",a.style.top=24*Math.random()+5+"px",java_toppings.appendChild(a)}java_addedToppings.includes("Cinnamon Powder")||java_addedToppings.push("Cinnamon Powder"),java_updateStatusText()}}function java_updateStatusText(){java_statusText.innerText="Crafting Your Drink...",java_addedToppings.length>0?java_selectionInfo.innerText=`${java_currentDrink} + ${java_addedToppings.join(", ")}`:java_selectionInfo.innerText=`${java_currentDrink}`}function java_lockAllControls(){java_drinkBtns.forEach(a=>a.disabled=!0),java_btnCream.disabled=!0,java_btnMarsh.disabled=!0,java_btnCinnStick.disabled=!0,java_btnCinnPowder.disabled=!0,java_prepareBtn.disabled=!0}function java_prepareOrder(){!java_currentDrink||java_isSpinning||java_isOrderCompleted||(java_isSpinning=!0,java_isOrderCompleted=!0,java_lockAllControls(),java_statusText.innerText="⏳ Preparing...",java_steam.classList.remove("opacity-0"),java_steam.classList.add("opacity-100"),java_toppings.classList.add("animate-orbit-swirl"),java_whippedCream.classList.contains("opacity-100")&&java_whippedCream.classList.add("animate-cream-orbit-swirl"),setTimeout(()=>{java_toppings.classList.remove("animate-orbit-swirl"),java_whippedCream.classList.remove("animate-cream-orbit-swirl"),java_isSpinning=!1,java_statusText.innerText=`${java_currentDrink} is Ready! Enjoy!`},1800))}function java_resetMug(){java_marshTimeouts.forEach(a=>clearTimeout(a)),java_marshTimeouts=[],java_currentDrink=null,java_addedToppings=[],java_isOrderCompleted=!1,java_isSpinning=!1,java_drink.classList.add(...java_drinkEmptyClasses),java_whippedCream.classList.remove(...java_creamActiveClasses,"animate-cream-orbit-swirl"),java_whippedCream.classList.add(...java_creamHiddenClasses),java_toppings.innerHTML="",java_toppings.classList.remove("animate-orbit-swirl"),java_steam.classList.remove("opacity-100"),java_steam.classList.add("opacity-0"),java_drinkBtns.forEach(a=>a.disabled=!1),java_btnCream.disabled=!0,java_btnMarsh.disabled=!0,java_btnCinnStick.disabled=!0,java_btnCinnPowder.disabled=!0,java_prepareBtn.disabled=!0,java_statusText.innerText="Your Mug is Empty ☕",java_selectionInfo.innerText="Please choose a winter drink"}
