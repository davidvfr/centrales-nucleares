var config = {
    style: 'mapbox://styles/davidvquez/cmlqx7dp1001a01sc0jqb74x5',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoiZGF2aWR2cXVleiIsImEiOiJjbWtwaHRtb3AwaTk3M2RvZjc2am81cTJ0In0.AxZpN_pHXZDntt1iFAwAbw',
    showMarkers: true,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'La energía nuclear en España',
    subtitle: 'Instalaciones nucleares en el territorio español',
    byline: 'Haz RTVE',
    footer: 'Fin de la presentación. <br> Creado mediante la plantilla <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> para Haz RTVE.',
    chapters: [


      {
            id: 'intro',
            alignment: 'fully',
            hidden: false,
            title: 'LAS INSTALACIONES NUCLEARES ESPAÑOLAS',

            description: 'En la actualidad hay un debate en España, y a nivel global, sobre la energía nuclear. En lo más inmediato, se ha centrado en retrasar o no el cierre de centrales cuya autorización de funcionamiento vence en fechas próximas.<br>Desplázate hacia abajo para ver las instalaciones de energía nuclear existentes en España.<br><br> Principales fuentes de información: <a href="https://www.csn.es/gl/centrales-nucleares-de-espana/">Consejo de Seguridad Nuclear</a> y <a href="https://www.miteco.gob.es/ca/energia/nuclear/centrales/espana.html">Ministerio para la Transición Ecológica y el Reto Demográfico</a>',
            location: {
                center: [-5.6960831, 39.8076303],
                zoom: 5,
                pitch: 10,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },



        {
            id: 'first',
            alignment: 'left',
            hidden: false,
            title: 'Central Nuclear de Almaraz',
            image: './assets/almaraz.jpg',
            description: 'La central nuclear de Almaraz, en Cáceres, cuenta con dos reactores. Está operativa desde 1983 (1984 en el caso de Almaraz II). Actualmente las autorizaciones de operación vencen en 2027 y 2028, aunque sus responsables han solicidado ampliarlas hasta 2030.<br><br>Imagen vía <a href="https://commons.wikimedia.org/wiki/File:Centraldealmaraz.JPG">Wikimedia Commons</a>',
            location: {
                center: [-5.6960831, 39.8076303],
                zoom: 8.5,
                pitch: 60,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Central Nuclear de Ascó',
            image: './assets/asco.jpg',
            description: 'La central nuclear de Ascó, en Tarragona, cuenta con dos reactores. En 2021 el Gobierno de España renovó su autorización de operación hasta 2030 (Ascó II) y 2031 (Ascó II). La actividad de estos dos reactores comenzó en 1984 y 1986. <br><br>Imagen vía <a href="https://commons.wikimedia.org/wiki/File:Asc%C3%B3_nuclear_power_plant_-_smokestack.JPG">Wikimedia Commons</a>',
            location: {
                center: [ 0.5692685, 41.2011359],
                zoom: 8.5,
                pitch: 60,
                bearing: -43.2,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: [

            ]
        },
        {
            id: 'third-identifier',
            alignment: 'left',
            hidden: false,
            title: 'Central Nuclear de Cofrentes',
            image: './assets/cofrentes.jpg',
            description: 'Cofrentes se encuentra en la provincia de València. Funciona desde 1985 y su licencia expira en 2030.<br><br>Imagen vía <a href="https://commons.wikimedia.org/wiki/File:Cofrentes_nuclear_power_plant_-_General_view.JPG">Wikimedia Commons</a>',
            location: {
                center: [-1.0547093, 39.214621 ],
                zoom: 12.52,
                pitch: 8.01,
                bearing: -40.00
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fourth-chapter',
            alignment: 'right',
            hidden: false,
            title: 'Central Nuclear de Trillo',
            image: './assets/trillo.jpg',
            description: 'Trillo se encuentra en la provincia de Guadalajara. Se puso en marcha en 1988 y tiene licencia hasta el año 2025.<br><br>Imagen vía <a href="https://commons.wikimedia.org/wiki/File:Vista_de_la_central_nuclear_de_Trillo_-_panoramio.jpg">Wikimedia Commons</a>',
            location: {
                center: [-2.6246575, 40.7005446],
                zoom: 12.52,
                pitch: 8.01,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
                {
            id: 'fifth-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Central Nuclear de Vandellòs II',
            image: './assets/vandellos2.jpg',
            description: 'Vandellós II inició su actividad el 8 de marzo de 1988 y tiene concedida la renovación de la autorización de explotación hasta el 27 de julio de 2030. <br><br>Imagen vía <a href="https://commons.wikimedia.org/wiki/File:%D0%90%D1%82%D0%BE%D0%BC%D0%BD%D0%B0%D1%8F_%D1%81%D1%82%D0%B0%D0%BD%D1%86%D0%B8%D1%8F_%D0%92%D0%B0%D0%BD%D0%B4%D0%B5%D0%BB%D1%8C%D0%BE%D1%81.jpg">Wikimedia Commons</a>',
            location: {
                center: [0.8664092, 40.9528933],
                zoom: 12.52,
                pitch: 8.01,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },

      {
            id: 'intermission',
            alignment: 'fully',
            hidden: false,
            title: 'CENTRALES NO OPERATIVAS',

            description: 'Además de las centrales en funcionamiento, son varios los reactores en desuso. Se incluye también Lemóniz, central que se llegó a construir pero que nunca ha llegado a estar en funcionamiento a raíz de la moratoria nuclear de los años ochenta. Otras centrales proyectadas nunca comenzaron su construcción debido a esa moratoria.',
            location: {
                center: [-5.6960831, 39.8076303],
                zoom: 5,
                pitch: 10,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },



 //INICIO DE CENTRALES NO OPERATIVAS   
//ZORITA
        {
            id: 'seventh-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Central Nuclear José Cabrera (Zorita)',
            image: './assets/zorita.jpg',
            description: 'La central nuclear José Cabrera está situada en el municipio de Almonacid de Zorita (Guadalajara), junto al río Tajo. Se conectó a a la red eléctrica en 1969 y estuvo operativa 39 años. Los combustibles nucleares gastados de la central se están almacenando temporalmente en el denominado Almacén Temporal Individualizado (ATI) de la instalación. <br><br>Imagen vía <a href="https://commons.wikimedia.org/wiki/File:Nuclear_power_station_in_Almonacid_de_Zorita_(Spain).jpg">Wikimedia Commons</a>',
            location: {
                center: [-2.964722, 40.335278],
                zoom: 8.5,
                pitch: 60,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },

              {
            id: 'eigth-chapter',
            alignment: 'right',
            hidden: false,
            title: 'Central Nuclear Santa María de Garoña',
            image: './assets/garona.jpg',
            description: 'La central nuclear Santa María de Garoña está situada en la mancomunidad de municipios de Valle de Tobalina en el margen derecho del rio Ebro. Se dejó de explotar en 2013 y se encuentra en su primera fase de desmantelamiento. <br><br>Imagen vía <a href="https://gl.wikipedia.org/wiki/Ficheiro:HD.15.113_(11841851894).jpg#/media/Ficheiro:HD.15.113_(11841851894).jpg">Wikimedia Commons</a>',
            location: {
                center: [-3.206111, 42.775278],
                zoom: 8.5,
                pitch: 60,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
//VANDELLOS I
              {
            id: 'ninth-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Central Nuclear Vandellòs I',
            image: './assets/vandellos2.jpg',
            description: 'Tuvo autorización como central nuclear entre los años 1972 y 1995. Finalizada su explotación comercial tras un incendio ocurrido el 19 de octubre de 1989, se inició su desmantelamiento parcial en virtud de una orden ministerial de 1998.br><br>Imagen vía <a href="https://commons.wikimedia.org/wiki/File:Centraldealmaraz.JPG">Wikimedia Commons</a>',
            location: {
                center: [0.8651, 40.9512],
                zoom: 8.5,
                pitch: 60,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },

              {
            id: 'tenth-chapter',
            alignment: 'right',
            hidden: false,
            title: 'Central Nuclear de Lemóniz',
            image: './assets/lemoniz.jpg',
            description: 'La central nuclear de Lemóniz, en Euskadi, se concibió como una instalación puntera y en ella se invirtieron miles de millones. Pero con la moratoria nuclear de 1984 nunca llegó a entar en funcionamiento.<br><br>Imagen vía <a href="https://gl.wikipedia.org/wiki/Ficheiro:Central_nuclear_de_Lem%C3%B3niz_(Vista_Suroeste).JPG">Wikimedia Commons</a>',
            location: {
                center: [-2.8715, 43.4312],
                zoom: 8.5,
                pitch: 60,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },

                      {
            id: 'intermission-two',
            alignment: 'fully',
            hidden: false,
            title: 'ALMACENAR LOS RESIDUOS NUCLEARES',
            description: 'El almacenamiento de los residuos radiactivos en España se gestiona en función de su nivel de radiactividad: los residuos de baja y media actividad se almacenan de forma definitiva en las instalaciones de El Cabril, ubicadas en la provincia de Córdoba. Por su parte, el combustible gastado y los residuos de alta actividad se custodian de forma provisional en los Almacenes Temporales Individualizados (ATI) situados dentro de los recintos de cada central nuclear. Tras descartarse definitivamente el proyecto para construir un único Almacén Temporal Centralizado (ATC), el Gobierno aprobó en el Séptimo Plan General de Residuos Radiactivos (PGRR) mantener estos residuos en Almacenes Temporales Descentralizados (ATD) en las propias plantas. No deja de ser una solución no definitiva.',
            location: {
                center: [-2.6246575, 40.7005446],
                zoom: 8.5,
                pitch: 60,
                bearing: -43.2,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        

              {
            id: 'eleventh-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Centro de almacenamiento de residuos radiactivos sólidos de Sierra Albarrana (El Cabril)',
            image: 'https://www.csn.es/documents/10182/977413/El+Cabril.jpg/c9bc7ee3-e0e5-4c84-ae7f-3dc5600b63bd?t=1427371047088',
            description: 'El centro de almacenamiento de residuos radiactivos sólidos de Sierra Albarrana (El Cabril, Córdoba) está situado en la provincia de Córdoba, en las estribaciones de Sierra Albarrana, sistema montañoso de Sierra Morena dentro del término municipal de Hornachuelos. El Cabril es una instalación nuclear que dispone de autorización de explotación otorgada por Orden del Ministerio de Economía de 5 de octubre de 2001, que le capacita para el almacenamiento de residuos radiactivos de baja y media actividad.<br><br>Imagen vía <a href="https://www.csn.es/documents/10182/977413/El+Cabril.jpg/c9bc7ee3-e0e5-4c84-ae7f-3dc5600b63bd?t=1427371047088">Consejo de Seguridad Nuclear</a>',
            location: {
                center: [-5.403611, 38.0775],
                zoom: 8.5,
                pitch: 60,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
                   {
            id: 'end',
            alignment: 'fully',
            hidden: false,
            title: 'El FUTURO',
            description: 'El futuro de las centrales nucleares en España está marcado por el denominado apagón nuclear, un plan de cierre progresivo y escalonado acordado entre el Gobierno y las empresas eléctricas. Esta estrategia es una pieza central de la política medioambiental, que busca culminar la transición hacia un modelo energético descarbonizado y basado predominantemente en fuentes renovables<br><br>Este proceso de transición no está exento de retos y de un debate continuo. El principal desafío técnico consiste en sustituir la energía nuclear —que proporciona una carga base constante y estable a la red— por fuentes intermitentes como la solar y la eólica, lo que exige un desarrollo masivo de sistemas de almacenamiento y de interconexiones internacionales.',
            location: {
                center: [-2.6246575, 40.7005446],
                zoom: 8.5,
                pitch: 60,
                bearing: -43.2,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
     {
            id: 'epilogue',
            alignment: 'fully',
            hidden: false,
            title: 'MÁS INFORMACIÓN',

            description: '<a href="https://www.miteco.gob.es/ca/energia/nuclear/centrales/espana.html">Ministerio para la Transición Ecológica y el Reto Demográfico</a><br><br><a href="https://www.csn.es/">Consejo de Seguridad Nuclear</a><br><br><a href="https://www.enresa.es/">ENRESA</a>',
            location: {
                center: [-5.6960831, 39.8076303],
                zoom: 5,
                pitch: 10,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },

    ]
};
