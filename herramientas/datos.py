# Datos de los paradores para la app (genera datos.json)
import json, unicodedata, re

# prov | nombre | año | lat,lon | tipo | edificio (frase corta)
L = """A Coruña|Ferrol|1960|43.4808,-8.2402|casona|Casona señorial junto al puerto de Ferrol
A Coruña|Costa da Morte|2020|43.1062,-9.2175|moderno|Edificio moderno frente al mar en Muxía
A Coruña|Santiago de Compostela|1986|42.8814,-8.5458|hospital|Hostal de los Reyes Católicos, antiguo hospital de peregrinos del siglo XV
Álava|Argómaniz|1978|42.8667,-2.55|palacio|Palacio renacentista de los Larrea
Albacete|Albacete|1970|38.9625,-1.8228|casona|Casa de campo de estilo manchego
Alicante|Jávea|1965|38.7892,0.1631|moderno|Edificio moderno junto a la playa del Arenal
Almería|Mojácar|1966|37.1406,-1.8506|moderno|Edificio moderno frente al Mediterráneo
Asturias|Cangas de Onís|1998|43.3664,-5.1514|monasterio|Monasterio de San Pedro de Villanueva, junto al río Sella
Asturias|Corias|2013|43.1947,-6.5436|monasterio|Monasterio de Corias, el «Escorial asturiano»
Asturias|Gijón|1967|43.5374,-5.6423|molino|Antiguo molino de agua en el parque de Isabel la Católica
Ávila|Ávila|1966|40.6581,-4.7014|palacio|Palacio de Piedras Albas, pegado a la muralla
Ávila|Gredos|1928|40.3549,-5.1134|moderno|El primer parador de la red, en la sierra de Gredos
Badajoz|Mérida|1933|38.9186,-6.3457|convento|Antiguo convento de Jesús Nazareno
Badajoz|Zafra|1968|38.4241,-6.4167|castillo|Alcázar de los Duques de Feria
Barcelona|Cardona|1976|41.9144,1.6856|castillo|Castillo medieval sobre la montaña de sal
Barcelona|Vic-Sau|1972|41.9724,2.3858|moderno|Edificio de estilo masía junto al pantano de Sau
Burgos|Lerma|2003|42.026,-3.755|palacio|Palacio Ducal del duque de Lerma
Cáceres|Cáceres|1989|39.4742,-6.37|palacio|Palacio en la ciudad monumental de Cáceres
Cáceres|Guadalupe|1965|39.4523,-5.3272|hospital|Antiguo hospital del siglo XV frente al monasterio
Cáceres|Jarandilla de la Vera|1966|40.1293,-5.6612|castillo|Castillo de los Condes de Oropesa, donde vivió Carlos V
Cáceres|Plasencia|2000|40.0291,-6.094|convento|Convento de Santo Domingo
Cáceres|Trujillo|1984|39.4653,-5.8789|convento|Convento de Santa Clara
Cádiz|Arcos de la Frontera|1966|36.7509,-5.8066|casona|Casa del Corregidor, asomada a la peña
Cádiz|Cádiz|1929|36.536,-6.304|moderno|Edificio moderno frente al Atlántico, junto al parque Genovés
Cantabria|Fuente Dé|1966|43.1456,-4.81|moderno|Edificio de montaña al pie de los Picos de Europa
Cantabria|Limpias|2004|43.3628,-3.4247|palacio|Palacio de Eguilior, en un gran jardín
Cantabria|Santillana del Mar|2000|43.3926,-4.1050|casona|Casona montañesa en la villa medieval
Cantabria|Santillana Gil Blas|1946|43.3940,-4.1042|casona|Casa de los Barreda-Bracho, en la plaza de la villa
Castellón|Benicarló|1935|40.4186,0.4231|moderno|Edificio blanco entre palmeras junto al mar
Ceuta|Ceuta|1986|35.8867,-5.3|moderno|Junto a las Murallas Reales
Ciudad Real|Almagro|1979|38.8864,-3.7141|convento|Convento de Santa Catalina
Ciudad Real|Manzanares|1932|38.9961,-3.3724|moderno|Edificio manchego junto a la carretera de Andalucía
Córdoba|Córdoba|1960|37.9033,-4.7867|moderno|Edificio moderno en La Arruzafa, donde estuvo el palacio de Abderramán I
Cuenca|Alarcón|1966|39.5465,-2.0831|castillo|Castillo árabe sobre una hoz del río Júcar
Cuenca|Cuenca|1993|40.0793,-2.1266|convento|Convento de San Pablo, frente a las Casas Colgadas
Gipuzkoa|Hondarribia|1968|43.3624,-1.7915|castillo|Castillo de Carlos V
Girona|Aiguablava|1966|41.9378,3.2183|moderno|Edificio moderno sobre una cala de la Costa Brava
Granada|Granada|1954|37.1755,-3.5867|convento|Convento de San Francisco, dentro de la Alhambra
Guadalajara|Molina de Aragón|2025|40.8439,-1.8886|moderno|Edificio de nueva planta, uno de los más recientes
Guadalajara|Sigüenza|1976|41.0642,-2.6414|castillo|Castillo de los obispos de Sigüenza
Huelva|Ayamonte|1966|37.2264,-7.4064|moderno|Edificio moderno con vistas al Guadiana y Portugal
Huelva|Mazagón|1968|37.1130,-6.7700|moderno|Edificio moderno sobre la playa, junto a Doñana
Huesca|Bielsa|1968|42.6795,0.0849|moderno|Edificio de montaña en el valle de Pineta, frente a Monte Perdido
Illes Balears|Ibiza|2026|38.9067,1.4363|castillo|Castillo y Almudaina de Dalt Vila, el primero de Baleares
Jaén|Cazorla|1965|37.8892,-2.9528|moderno|Edificio de montaña en la sierra de Cazorla
Jaén|Jaén|1965|37.7674,-3.7995|castillo|Junto al castillo de Santa Catalina, sobre la ciudad
Jaén|Úbeda|1930|38.0082,-3.3672|palacio|Palacio del Deán Ortega, en la plaza Vázquez de Molina
La Rioja|Calahorra|1975|42.3033,-1.9647|moderno|Edificio moderno en la ciudad de Quintiliano
La Rioja|Santo Domingo Bernardo de Fresneda|1965|42.4405,-2.9545|convento|Convento de San Francisco
La Rioja|Santo Domingo de la Calzada|1965|42.4419,-2.9525|hospital|Antiguo hospital de peregrinos del Camino de Santiago
Las Palmas|Cruz de Tejeda|1945|28.0064,-15.5998|moderno|Edificio de montaña en el centro de Gran Canaria
León|León|1964|42.6018,-5.5821|convento|Convento de San Marcos, joya del plateresco
León|Villafranca del Bierzo|1959|42.606,-6.8107|moderno|Edificio moderno en el Camino de Santiago
Lleida|Artiés|1980|42.7007,0.8708|casona|Casa de Gaspar de Portolá, en el valle de Arán
Lleida|La Seu d'Urgell|1979|42.3578,1.4586|convento|Antiguo convento de Santo Domingo, con su claustro
Lleida|Lleida|2017|41.6167,0.6266|convento|Antiguo convento del Roser
Lleida|Vielha|1966|42.7023,0.7958|moderno|Edificio de montaña en el valle de Arán
Lugo|Monforte de Lemos|2003|42.5236,-7.5103|monasterio|Monasterio de San Vicente do Pino, junto al castillo
Lugo|Ribadeo|1958|43.5372,-7.0431|casona|Casona gallega asomada a la ría
Lugo|Vilalba|1967|43.2967,-7.6814|castillo|Torre de los Andrade
Madrid|Alcalá de Henares|2009|40.4815,-3.3615|convento|Antiguo colegio-convento de Santo Tomás
Madrid|Chinchón|1982|40.1395,-3.4234|convento|Convento de los agustinos
Málaga|Antequera|1940|37.0253,-4.5639|moderno|Edificio moderno con vistas a la vega
Málaga|Málaga Gibralfaro|1948|36.7233,-4.4108|moderno|Junto al castillo de Gibralfaro, sobre la ciudad
Málaga|Málaga Golf|1956|36.6515,-4.474|moderno|Edificio junto a la playa y al campo de golf
Málaga|Nerja|1965|36.75,-3.8709|moderno|Edificio moderno sobre el acantilado y la playa de Burriana
Málaga|Ronda|1994|36.741,-5.1666|edificio|Antiguo ayuntamiento, al borde del Tajo
Melilla|Melilla|1973|35.2964,-2.9376|moderno|Edificio moderno con vistas a Melilla la Vieja
Murcia|Lorca|2012|37.6775,-1.7058|castillo|Dentro del recinto del castillo de Lorca
Navarra|Olite|1966|42.4821,-1.6503|castillo|Palacio de los Reyes de Navarra
Ourense|Castillo de Monterrei|2015|41.9468,-7.4494|castillo|Junto al castillo de Monterrei, sobre el valle de Verín
Ourense|Santo Estevo|2004|42.4172,-7.6856|monasterio|Monasterio de Santo Estevo, en la Ribeira Sacra
Ourense|Verín|1967|41.9408,-7.4358|moderno|Pazo de nueva planta frente al castillo de Monterrei
Palencia|Cervera de Pisuerga|1975|42.8716,-4.5214|moderno|Edificio de montaña junto al embalse de Ruesga
Pontevedra|Baiona|1966|42.1256,-8.85|castillo|Fortaleza de Monterreal, rodeada por el mar
Pontevedra|Cambados|1966|42.5144,-8.8138|pazo|Pazo de Bazán, en la ría de Arousa
Pontevedra|Pontevedra|1955|42.4342,-8.6461|pazo|Pazo de los Condes de Maceda
Pontevedra|Tui|1968|42.0458,-8.6456|pazo|Pazo de piedra junto al río Miño
Salamanca|Ciudad Rodrigo|1929|40.5964,-6.5362|castillo|Castillo de Enrique II de Trastámara
Salamanca|Salamanca|1981|40.955,-5.668|moderno|Edificio moderno con vistas a la ciudad dorada
Santa Cruz de Tenerife|El Hierro|1981|27.7172,-17.9584|moderno|Casona canaria frente al mar, en Las Playas
Santa Cruz de Tenerife|La Gomera|1972|28.0911,-17.1082|moderno|Casona canaria sobre San Sebastián de La Gomera
Santa Cruz de Tenerife|La Palma|1999|28.6443,-17.7733|moderno|Casona canaria con jardín, en Breña Baja
Santa Cruz de Tenerife|Las Cañadas del Teide|1960|28.2244,-16.6271|moderno|Edificio de montaña al pie del Teide
Segovia|La Granja|2007|40.9012,-4.0079|palacio|Casa de los Infantes, en el Real Sitio
Segovia|Segovia|1978|40.9604,-4.11|moderno|Edificio moderno con vistas al acueducto y la catedral
Sevilla|Carmona|1976|37.473,-5.6331|castillo|Alcázar del Rey Don Pedro
Soria|Soria|1966|41.7615,-2.4584|moderno|Edificio moderno en el parque del Castillo, sobre el Duero
Tarragona|Tortosa|1976|40.8136,0.5181|castillo|Castillo de la Zuda
Teruel|Alcañiz|1968|41.0483,-0.1326|castillo|Castillo de los Calatravos
Teruel|Teruel|1956|40.3622,-1.1171|moderno|Edificio de estilo mudéjar
Toledo|Oropesa|1930|39.92,-5.1737|castillo|Castillo-palacio de los Condes de Oropesa
Toledo|Toledo|1968|39.8483,-4.0187|moderno|Edificio con la mejor vista de Toledo, en el cerro del Emperador
Valencia|El Saler|1966|39.3825,-0.3325|moderno|Edificio moderno entre dunas, junto a la Albufera
Valladolid|Tordesillas|1958|41.5009,-5.0005|casona|Casona castellana entre pinares
Zamora|Benavente|1972|41.9982,-5.6813|castillo|Torre del Caracol, del castillo de los Condes de Benavente
Zamora|Puebla de Sanabria|1945|42.0553,-6.6336|moderno|Edificio moderno cerca del lago de Sanabria
Zamora|Zamora|1966|41.5022,-5.7478|palacio|Palacio de los Condes de Alba y Aliste
Zaragoza|Sos del Rey Católico|1975|42.4973,-1.2157|moderno|Edificio de piedra en la villa natal de Fernando el Católico
Zaragoza|Veruela|2026|41.8122,-1.6929|monasterio|Monasterio de Veruela, el parador número 100 (aún sin abrir)
Portugal|Casa da Ínsua|2015|40.6767,-7.6967|palacio|Casa señorial del siglo XVIII en Penalva do Castelo (Portugal)"""

CCAA = {"A Coruña":"Galicia","Lugo":"Galicia","Ourense":"Galicia","Pontevedra":"Galicia","Asturias":"Asturias","Cantabria":"Cantabria",
"Álava":"País Vasco","Gipuzkoa":"País Vasco","Navarra":"Navarra","La Rioja":"La Rioja","Huesca":"Aragón","Teruel":"Aragón","Zaragoza":"Aragón",
"Barcelona":"Cataluña","Girona":"Cataluña","Lleida":"Cataluña","Tarragona":"Cataluña","Castellón":"Comunidad Valenciana","Valencia":"Comunidad Valenciana","Alicante":"Comunidad Valenciana",
"Murcia":"Región de Murcia","Illes Balears":"Islas Baleares","Madrid":"Comunidad de Madrid","Ávila":"Castilla y León","Burgos":"Castilla y León","León":"Castilla y León","Palencia":"Castilla y León","Salamanca":"Castilla y León","Segovia":"Castilla y León","Soria":"Castilla y León","Valladolid":"Castilla y León","Zamora":"Castilla y León",
"Albacete":"Castilla-La Mancha","Ciudad Real":"Castilla-La Mancha","Cuenca":"Castilla-La Mancha","Guadalajara":"Castilla-La Mancha","Toledo":"Castilla-La Mancha","Badajoz":"Extremadura","Cáceres":"Extremadura",
"Almería":"Andalucía","Cádiz":"Andalucía","Córdoba":"Andalucía","Granada":"Andalucía","Huelva":"Andalucía","Jaén":"Andalucía","Málaga":"Andalucía","Sevilla":"Andalucía",
"Las Palmas":"Canarias","Santa Cruz de Tenerife":"Canarias","Ceuta":"Ceuta","Melilla":"Melilla","Portugal":"Portugal"}

# Fotos donadas por Paradores de Turismo a Wikimedia Commons (CC BY-SA 4.0, autor «Paradores»), salvo las marcadas
FOT = """Ferrol|Parador de Ferrol 1.jpg|Parador de Ferrol 2.jpg|Parador de Ferrol 3.jpg|Parador de Ferrol 4.jpg
Costa da Morte|Parador Costa da Morte.jpg~CC BY-SA 4.0~Alfonso Márquez|Muxía (42401564).jpeg~CC BY 3.0~Francisco Lopez Riveiros~El santuario de la Virxe da Barca, en Muxía|Muxía Costa da Morte camino de madera a la playa.jpg~CC BY-SA 4.0~Tanja Freibott~Camino de madera a la playa, en Muxía
Santiago de Compostela|Parador de Santiago de Compostela 1.jpg|Parador de Santiago de Compostela 2.jpg|Parador de Santiago de Compostela 3.jpg|Parador de Santiago de Compostela 4.jpg
Argómaniz|Parador Argomaniz 1.jpg|Parador Argomaniz 2.jpg|Parador Argomaniz 3.jpg|Parador Argomaniz 4.jpg
Albacete|Parador de Albacete 1.jpg|Parador de Albacete 3.jpg|Parador de Albacete 4.jpg
Jávea|Parador de Jávea 1.jpg|Parador de Jávea 2.jpg|Parador de Jávea 3.jpg|Parador de Jávea 4.jpg
Mojácar|Parador de Mojacar 1.jpg|Parador de Mojacar 2.jpg|Parador de Mojacar 3.jpg|Parador de Mojacar 4.jpg
Cangas de Onís|Parador de Cangas de Onis 1.jpg|Parador de Cangas de Onis 2.jpg|Parador de Cangas de Onis 3.jpg|Parador de Cangas de Onis 4.jpg
Corias|Parador de Corias 1.jpg|Parador de Corias 2.jpg|Parador de Corias 3.jpg|Parador de Corias 4.jpg
Gijón|Parador de Gijón 1.jpg|Parador de Gijón 2.jpg|Parador de Gijón 3.jpg|Parador de Gijón 4.jpg
Ávila|Parador de Avila 1.jpg|Parador de Avila 2.jpg|Parador de Avila 3.jpg|Parador de Avila 4.jpg
Gredos|Parador de Gredos 1.jpg|Parador de Gredos 2.jpg|Parador de Gredos 3.jpg|Parador de Gredos 4.jpg
Mérida|Parador de Mérida 1.jpg|Parador de Mérida 2.jpg|Parador de Mérida 3.jpg|Parador de Mérida 4.jpg
Zafra|Parador de Zafra 1.JPG|Parador de Zafra 2.jpg|Parador de Zafra 3.jpg|Parador de Zafra 4.JPG
Cardona|Parador de Cardona 1.jpg|Parador de Cardona 2.jpg|Parador de Cardona 3.jpg|Parador de Cardona.jpg~CC BY-SA 3.0~Paradores
Vic-Sau|Parador de Vic Sau 1.jpg|Parador de Vic Sau 2.jpg|Parador de Vic Sau 3.jpg|Parador de Vic Sau 4.jpg
Lerma|Parador de Lerma 1.jpg|Parador de Lerma 2.jpg|Parador de Lerma 3.jpg|Parador de Lerma 4.jpg
Cáceres|Parador de Cáceres 1.jpg|Parador de Cáceres 2.jpg|Parador de Cáceres 3.jpg|Parador de Cáceres 4.jpg
Guadalupe|Parador de Guadalupe 1.jpg|Parador de Guadalupe 2.jpg|Parador de Guadalupe 3.jpg|Parador de Guadalupe 4.jpg
Jarandilla de la Vera|Parador de Jarandilla 1.jpg|Parador de Jarandilla 2.jpg|Parador de Jarandilla 3.jpg|Parador de Jarandilla 4.jpg
Plasencia|Parador de Plasencia 1.jpg|Parador de Plasencia 2.jpg|Parador de Plasencia 3.jpg
Trujillo|Parador de Trujillo 1.jpg|Parador de Trujillo 2.jpg|Parador de Trujillo 3.jpg|Parador de Trujillo 4.jpg
Arcos de la Frontera|Parador Arcos de la Frontera 1.jpg|Parador Arcos de la Frontera 2.jpg|Parador Arcos de la Frontera 3.jpg|Parador Arcos de la Frontera 4.jpg
Cádiz|Parador de Cádiz 1.jpg|Parador de Cádiz 2.jpg|Parador de Cádiz 3.jpg|Parador de Cádiz 4.jpg
Fuente Dé|Parador Fuente Dé 1.jpg|Parador Fuente Dé 2.jpg|Parador Fuente Dé 3.jpg|Parador Fuente Dé 4.jpg
Limpias|Parador de Limpias 1.jpg|Parador de Limpias 2.jpg|Parador de Limpias 3.jpg|Parador de Limpias 4.jpg
Santillana del Mar|Parador de Santillana del Mar 1.jpg|Parador de Santillana del Mar 2.JPG|Parador de Santillana del Mar 3.jpg|Parador de Santillana del Mar 4.jpg
Santillana Gil Blas|Santillana del Mar - Parador Nacional Gil Blas 1.jpg~CC0~Zarateman|Santillana del Mar - Parador Nacional Gil Blas 4.jpg~CC0~Zarateman|Santillana del Mar - Parador Nacional Gil Blas 6.jpg~CC0~Zarateman
Benicarló|Parador de Benicarló 1.jpg|Parador de Benicarló 2.jpg|Parador de Benicarló 3.jpg|Parador de Benicarló 4.jpg
Ceuta|Parador de Ceuta 1.jpg|Parador de Ceuta 2.jpg|Parador de Ceuta 3.jpg
Almagro|Parador de Almagro 1.jpg|Parador de Almagro 3.jpg|Parador de Almagro 5.jpg|Parador de Almagro 9.jpg
Manzanares|Parador de Manzanares 1.jpg|Parador de Manzanares 2.jpg|Parador de Manzanares 3.jpg|Parador de Manzanares 4.jpg
Córdoba|Parador de Córdoba 1.jpg|Parador de Córdoba 2.jpg|Parador de Córdoba 3.jpg|Parador de Córdoba 4.jpg
Alarcón|Parador de Alarcón castillo 1.jpg|Parador de Alarcón castillo 2.jpg|Parador de Alarcón castillo 3.jpg|Parador de Alarcón castillo 4.jpg
Cuenca|Parador de Cuenca 1.jpg|Parador de Cuenca 2.jpg|Parador de Cuenca 3.jpg
Hondarribia|Parador de Hondarribia 1.jpg|Parador de Hondarribia 2.jpg|Parador de Hondarribia 3.jpg|Parador de Hondarribia 4.jpg
Aiguablava|Parador de Aiguablava 1.jpg|Parador de Aiguablava 2.jpg|Parador de Aiguablava 3.jpg
Granada|Parador de Granada 1.jpg|Parador de Granada 2.jpg|Parador de Granada 3.jpg|Parador de Granada 4.jpg
Molina de Aragón|Castillo de Molina de Aragón--1.JPG~CC BY-SA 4.0~Lancastermerrin88~El castillo de Molina de Aragón, sobre la villa|Castillo de Molina de Aragón visto desde el municipio.JPG~CC BY-SA 4.0~Lancastermerrin88~El castillo de Molina de Aragón, visto desde la villa|Panorámica Castillo de Molina de Aragón.jpg~CC BY-SA 4.0~Cardenasjorge~Panorámica del castillo de Molina de Aragón
Sigüenza|Parador de Siguenza 1.jpg|Parador de Siguenza 2.jpg|Parador de Siguenza 3.jpg|Parador de Siguenza 4.jpg
Ayamonte|Parador de Ayamonte 1.jpg|Parador de Ayamonte 2.jpg|Parador de Ayamonte 3.jpg|Parador de Ayamonte 4.jpg
Mazagón|Parador de Mazagón 1.jpg|Parador de Mazagón 2.jpg|Parador de Mazagón 3.jpg|Parador de Mazagón 4.jpg
Bielsa|Parador de Bielsa 1.jpg|Parador de Bielsa 2.jpg|Parador de Bielsa 3.jpg|Parador de Bielsa 4.jpg
Ibiza|Ibiza City Dalt Vila asv2023-04 img1.jpg~Free Art License~A.Savin~Dalt Vila, la ciudad alta de Ibiza, donde está el parador
Cazorla|Parador de Cazorla1.jpg|Parador de Cazorla2.jpg|Parador de Cazorla3.jpg|Parador de Cazorla4.jpg
Jaén|Parador de Jaén 1.jpg|Parador de Jaén 2.jpg|Parador de Jaén 3.jpg|Parador de Jaén 4.jpg
Úbeda|Parador de Úbeda 1.jpg|Parador de Úbeda 2.jpg|Parador de Úbeda 3.jpg|Parador de Úbeda 4.jpg
Calahorra|Parador de Calahorra 1.jpg|Parador de Calahorra 2.jpg|Parador de Calahorra 3.jpg|Parador de Calahorra 4.jpg
Santo Domingo Bernardo de Fresneda|Parador Santo Domingo de la Calzada Bernardo de Fresneda 1.jpg|Parador Santo Domingo de la Calzada Bernardo de Fresneda 2.jpg|Parador Santo Domingo de la Calzada Bernardo de Fresneda 3.jpg|Parador Santo Domingo de la Calzada Bernardo de Fresneda 4.jpg
Santo Domingo de la Calzada|Parador de Santo Domingo de la Calzada 1.jpg|Parador de Santo Domingo de la Calzada 2.jpg
Cruz de Tejeda|Parador Cruz de Tejeda 1.jpg|Parador Cruz de Tejeda 2.jpg|Parador Cruz de Tejeda 3.jpg
León|Parador de León 1.jpg|Parador de León 2.jpg|Parador de León 3.jpg|Parador de León 4.jpg
Villafranca del Bierzo|Parador de Villafranca del Bierzo 1.jpg|Parador de Villafranca del Bierzo 3.jpg
Artiés|Parador de Arties 1.jpg|Parador de Arties 2.jpg|Parador de Arties 3.jpg|Parador de Arties 4.jpg
La Seu d'Urgell|Parador de la Seu d´Urgel 1.jpg|Parador de la Seu d´Urgel 2.jpg|Parador de la Seu d´Urgel 3.jpg|Parador de la Seu d´Urgel 4.jpg
Lleida|Antic convent del Roser — exterior 01.jpg~CC BY-SA 4.0~ESM|Antic convent del Roser — entrada.jpg~CC BY-SA 4.0~ESM
Vielha|Parador de Vielha 1.jpg|Parador de Vielha 2.jpg|Parador de Vielha 3.jpg|Parador de Vielha 4.jpg
Monforte de Lemos|Parador de Monforte 1.jpg|Parador de Monforte 2.jpg|Parador de Monforte 3.jpg|Parador de Monforte 4.jpg
Ribadeo|Parador de Ribadeo 1.jpg|Parador de Ribadeo 2.jpg|Parador de Ribadeo 3.jpg
Vilalba|Parador de Vilalba 1.jpg|Parador de Vilalba 2.jpg
Alcalá de Henares|Parador de Alcalá de Henares 1.jpg|Parador de Alcalá de Henares 2.jpg|Parador de Alcalá de Henares 3.jpg|Parador de Alcalá de Henares 4.jpg
Chinchón|Parador de Chinchón 1.jpg|Parador de Chinchón 2.jpg|Parador de Chinchón3.jpg|Parador de Chinchón 4.jpg
Antequera|Parador de Antequera 1.jpg|Parador de Antequera 2.jpg|Parador de Antequera 3.jpg|Parador de Antequera 4.jpg
Málaga Gibralfaro|Parador de Málaga Gibralfaro 1.jpg|Parador de Málaga Gibralfaro 2.jpg|Parador de Málaga Gibralfaro 3.jpg|Parador de Málaga Gibralfaro 4.jpg
Málaga Golf|Parador de Málaga Golf1.jpg|Parador de Málaga Golf2.jpg|Parador de Málaga Golf3.jpg|Parador de Málaga Golf4.jpg
Nerja|Parador de Nerja 1.jpg|Parador de Nerja 2.jpg|Parador de Nerja 3.jpg|Parador de Nerja 4.jpg
Ronda|Parador de Ronda 1.jpg|Parador de Ronda 3.jpg|Parador de Ronda 4.jpg|Parador de Ronda 5.jpg
Melilla|PARADOR DE MELILLA 11.jpg|PARADOR DE MELILLA 12.jpg|PARADOR DE MELILLA 20.jpg
Lorca|Parador de Lorca 1.jpg|Parador de Lorca 2.jpg|Parador de Lorca 3.jpg|Parador de Lorca 4.jpg
Olite|Parador de Olite 1.jpg|Parador de Olite 2.jpg|Parador de Olite 3.jpg|Parador de Olite 4.jpg
Castillo de Monterrei|Castelo de Monterrei, Monterrei, Ourense, vista sur.jpg~CC BY-SA 2.0~Ramon Piñeiro~El castillo de Monterrei|Castelo de Monterrei, Monterrei, Ourense, Pazo das Damas.jpg~CC BY-SA 2.0~Ramon Piñeiro~El Pazo das Damas, dentro del castillo de Monterrei
Santo Estevo|Parador de Santo Estevo 1.jpg|Parador de Santo Estevo 2.jpg|Parador de Santo Estevo 3.jpg|Parador de Santo Estevo 4.jpg
Verín|Parador de Verín 1.jpg|Parador de Verín 2.jpg|Parador de Verín 3.jpg|Parador de Verín 4.jpg
Cervera de Pisuerga|Parador de Cervera de Pisuerga 1.jpg|Parador de Cervera de Pisuerga 2.jpg|Parador de Cervera de Pisuerga 3.jpg|Parador de Cervera de Pisuerga 4.jpg
Baiona|Parador de Baiona 1.jpg|Parador de Baiona 2.jpg|Parador de Baiona 3.jpg|Parador de Baiona 4.jpg
Cambados|Parador de Cambados 1.jpg|Parador de Cambados 2.jpg|Parador de Cambados 3.jpg|Parador de Cambados 4.jpg
Pontevedra|Parador de Pontevedra 1.jpg|Parador de Pontevedra 2.jpg|Parador de Pontevedra 3.jpg|Parador de Pontevedra 4.jpg
Tui|Parador de Tui 1.jpg|Parador de Tui 2.jpg|Parador de Tui 3.jpg|Parador de Tui 5.jpg
Ciudad Rodrigo|Parador de Ciudad Rodrigo 1.jpg|Parador de Ciudad Rodrigo 2.jpg|Parador de Ciudad Rodrigo 4.jpg|Parador de Ciudad Rodrigo 5.jpg
Salamanca|Parador de Salamanca 1.jpg|Parador de Salamanca 2.jpg|Parador de Salamanca 3.jpg
El Hierro|Parador de El Hierro 1.jpg|Parador de El Hierro 2.jpg|Parador de El Hierro 3.jpg|Parador de El Hierro 4.jpg
La Gomera|Parador la Gomera 1.jpg|Parador la Gomera 2.jpg|Parador la Gomera 3.jpg|Parador la Gomera 4.jpg
La Palma|Parador de la Palma 1.jpg|Parador de la Palma 2.jpg|Parador de la Palma 3.jpg|Parador de la Palma 4.jpg
Las Cañadas del Teide|Parador de Las Cañadas del Teide 1.jpg|Parador de Las Cañadas del Teide 2.jpg|Parador de Las Cañadas del Teide 3.jpg|Parador de Las Cañadas del Teide 4.jpg
La Granja|Parador la Granja 1.jpg|Parador la Granja 2.jpg|Parador la Granja 3.jpg|Parador la Granja 4.jpg
Segovia|Parador de Segovia 1.jpg|Parador de Segovia 2.jpg|Parador de Segovia 3.jpg|Parador de Segovia 4.jpg
Carmona|Parador de Carmona 1.jpg|Parador de Carmona 2.jpg|Parador de Carmona 3.jpg|Parador de Carmona 4.jpg
Soria|Parador de Soria 1.jpg|Parador de Soria 2.jpg|Parador de Soria 3.jpg
Tortosa|Parador de Tortosa 1.jpg|Parador de Tortosa 2.jpg|Parador de Tortosa 3.jpg|Parador de Tortosa 4.jpg
Alcañiz|Parador de Alcañiz 1.jpg|Parador de Alcañiz 2.jpg|Parador de Alcañiz 3.jpg|Parador de Alcañiz 4.jpg
Teruel|Parador de Teruel 1.jpg|Parador de Teruel 2.jpg|Parador de Teruel 3.jpg|Parador de Teruel 4.jpg
Oropesa|Parador de Oropesa 1.jpg|Parador de Oropesa 2.jpg|Parador de Oropesa 3.jpg|Parador de Oropesa 4.jpg
Toledo|Parador de Toledo 1.jpg|Parador de Toledo 2.JPG|Parador de Toledo 3.jpg|Parador de Toledo 4.jpg
El Saler|Parador El Saler 1.jpg|Parador El Saler 2.jpg|Parador El Saler 3.jpg|Parador El Saler 4.jpg
Tordesillas|Parador de Tordesillas 1.jpg|Parador de Tordesillas 2.jpg|Parador de Tordesillas 3.jpg|Parador de Tordesillas 4.jpg
Benavente|Parador de Benavente 1.jpg|Parador de Benavente 2.jpg|Parador de Benavente 3.jpg|Parador de Benavente 4.jpg
Puebla de Sanabria|Parador Puebla de Sanabria 1.jpg|Parador Puebla de Sanabria 2.jpg|Parador Puebla de Sanabria 3.jpg|Parador Puebla de Sanabria 4.jpg
Zamora|Parador de Zamora 1.jpg|Parador de Zamora 2.jpg|Parador de Zamora 3.jpg|Parador de Zamora 4.jpg
Sos del Rey Católico|Parador de Sos del Rey Católico 1.jpg|Parador de Sos del Rey Católico 2.jpg|Parador de Sos del Rey Católico 3.jpg|Parador de Sos del Rey Católico 4.jpg
Veruela|Monasterio de Veruela, Vera de Moncayo, España, 2012-09-03, DD 01.JPG~CC BY-SA 3.0~Diego Delso~El monasterio de Veruela|Vera de Moncayo - Monasterio de Veruela 1.jpg~CC0~Zarateman~Otra vista del monasterio de Veruela
Casa da Ínsua|Casa da Ínsua 13.jpg~CC BY-SA 4.0~RicardoFilipePereira"""

SLUG_ESP = {"Costa da Morte":"parador-costa-da-morte","Ibiza":"parador-de-eivissa-dalt-vila","Castillo de Monterrei":"parador-castillo-de-monterrei",
 "La Seu d'Urgell":"parador-de-la-seu-durgell","Casa da Ínsua":"parador-casa-da-insua","Veruela":None}

def slug(s):
    s = unicodedata.normalize('NFD', s.lower()); s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')

fot = {}
for l in FOT.split('\n'):
    nom, *fs = l.split('|')
    lst=[]
    for f in fs:
        if not f: continue
        p=f.split('~')
        lst.append({"f":p[0],"lic":p[1] if len(p)>1 else "CC BY-SA 4.0","aut":p[2] if len(p)>2 else "Paradores de Turismo","pie":p[3] if len(p)>3 else ""})
    fot[nom]=lst

out=[]
for l in L.split('\n'):
    prov,nom,anio,ll,tipo,ed = l.split('|')
    lat,lon = map(float, ll.split(','))
    assert nom in fot, nom
    s = SLUG_ESP.get(nom, 'parador-de-'+slug(nom))
    out.append({"id":slug(nom),"nom":nom,"prov":prov,"ccaa":CCAA[prov],"anio":int(anio),"lat":lat,"lon":lon,"tipo":tipo,"ed":ed,
                "web":s,"fotos":fot[nom],"abierto": nom!="Veruela","espana": prov!="Portugal"})
assert len(out)==len(set(o['id'] for o in out))
json.dump(out, open('datos.json','w'), ensure_ascii=False, indent=0)
print(len(out), sum(o['abierto'] and o['espana'] for o in out), 'abiertos en España;', sum(1 for o in out if not o['fotos']), 'sin foto')
