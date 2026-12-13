var wms_layers = [];

var format__0 = new ol.format.GeoJSON();
var features__0 = format__0.readFeatures(json__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__0.addFeatures(features__0);
var lyr__0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__0, 
                style: style__0,
                popuplayertitle: 'محافظات المنطقة الشرقية',
                interactive: true,
                title: '<img src="styles/legend/_0.png" /> محافظات المنطقة الشرقية'
            });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'الحدود البحرية',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> الحدود البحرية'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'الحدود الادارية',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> الحدود الادارية'
            });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: 'الحدود السياسية',
                interactive: true,
                title: '<img src="styles/legend/_3.png" /> الحدود السياسية'
            });
var format_Eastern_water_ShieldDesalination_Plants_4 = new ol.format.GeoJSON();
var features_Eastern_water_ShieldDesalination_Plants_4 = format_Eastern_water_ShieldDesalination_Plants_4.readFeatures(json_Eastern_water_ShieldDesalination_Plants_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eastern_water_ShieldDesalination_Plants_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eastern_water_ShieldDesalination_Plants_4.addFeatures(features_Eastern_water_ShieldDesalination_Plants_4);
var lyr_Eastern_water_ShieldDesalination_Plants_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eastern_water_ShieldDesalination_Plants_4, 
                style: style_Eastern_water_ShieldDesalination_Plants_4,
                popuplayertitle: 'Eastern_water_Shield — Desalination_Plants',
                interactive: true,
    title: 'Eastern_water_Shield — Desalination_Plants<br />\
    <img src="styles/legend/Eastern_water_ShieldDesalination_Plants_4_0.png" /> Active<br />\
    <img src="styles/legend/Eastern_water_ShieldDesalination_Plants_4_1.png" /> Isolated<br />' });
var format_Strategic_Reservoirs_5 = new ol.format.GeoJSON();
var features_Strategic_Reservoirs_5 = format_Strategic_Reservoirs_5.readFeatures(json_Strategic_Reservoirs_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Strategic_Reservoirs_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Strategic_Reservoirs_5.addFeatures(features_Strategic_Reservoirs_5);
var lyr_Strategic_Reservoirs_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Strategic_Reservoirs_5, 
                style: style_Strategic_Reservoirs_5,
                popuplayertitle: 'Strategic_Reservoirs',
                interactive: true,
    title: 'Strategic_Reservoirs<br />\
    <img src="styles/legend/Strategic_Reservoirs_5_0.png" /> Backup_Ready<br />\
    <img src="styles/legend/Strategic_Reservoirs_5_1.png" /> Rerouted_Active<br />' });
var format_Water_Pipelines_6 = new ol.format.GeoJSON();
var features_Water_Pipelines_6 = format_Water_Pipelines_6.readFeatures(json_Water_Pipelines_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Water_Pipelines_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Water_Pipelines_6.addFeatures(features_Water_Pipelines_6);
var lyr_Water_Pipelines_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Water_Pipelines_6, 
                style: style_Water_Pipelines_6,
                popuplayertitle: 'Water_Pipelines',
                interactive: true,
    title: 'Water_Pipelines<br />\
    <img src="styles/legend/Water_Pipelines_6_0.png" /> Isolated_Rerouted<br />\
    <img src="styles/legend/Water_Pipelines_6_1.png" /> Normal_Flow<br />' });
var format_IoT_Cyber_Sensors_7 = new ol.format.GeoJSON();
var features_IoT_Cyber_Sensors_7 = format_IoT_Cyber_Sensors_7.readFeatures(json_IoT_Cyber_Sensors_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IoT_Cyber_Sensors_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IoT_Cyber_Sensors_7.addFeatures(features_IoT_Cyber_Sensors_7);
var lyr_IoT_Cyber_Sensors_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IoT_Cyber_Sensors_7, 
                style: style_IoT_Cyber_Sensors_7,
                popuplayertitle: 'IoT_Cyber_Sensors',
                interactive: true,
    title: 'IoT_Cyber_Sensors<br />\
    <img src="styles/legend/IoT_Cyber_Sensors_7_0.png" /> Breach_Detected<br />\
    <img src="styles/legend/IoT_Cyber_Sensors_7_1.png" /> Secure<br />' });

lyr__0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr_Eastern_water_ShieldDesalination_Plants_4.setVisible(true);lyr_Strategic_Reservoirs_5.setVisible(true);lyr_Water_Pipelines_6.setVisible(true);lyr_IoT_Cyber_Sensors_7.setVisible(true);
var layersList = [lyr__0,lyr__1,lyr__2,lyr__3,lyr_Eastern_water_ShieldDesalination_Plants_4,lyr_Strategic_Reservoirs_5,lyr_Water_Pipelines_6,lyr_IoT_Cyber_Sensors_7];
lyr__0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'name': 'name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'solar': 'solar', });
lyr__1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'LANDSEA_': 'LANDSEA_', 'LANDSEA_ID': 'LANDSEA_ID', 'SURFACE': 'SURFACE', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr__2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr__3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'THEME': 'THEME', 'ENTITY': 'ENTITY', 'FACC': 'FACC', 'STDB': 'STDB', 'SLS': 'SLS', 'USE': 'USE', 'ACC': 'ACC', 'BST': 'BST', 'WTI': 'WTI', 'Shape_Leng': 'Shape_Leng', });
lyr_Eastern_water_ShieldDesalination_Plants_4.set('fieldAliases', {'fid': 'fid', 'Plant_ID': 'Plant_ID', 'Plant_Name': 'Plant_Name', 'Lat': 'Lat', 'Lon': 'Lon', 'Water_Output_M3': 'Water_Output_M3', 'Cyber_Status': 'Cyber_Status', 'Emergency_Action': 'Emergency_Action', });
lyr_Strategic_Reservoirs_5.set('fieldAliases', {'fid': 'fid', 'Reservoir_ID': 'Reservoir_ID', 'Reservoir_Name': 'Reservoir_Name', 'Lat': 'Lat', 'Lon': 'Lon', 'Emergency_Action': 'Emergency_Action', });
lyr_Water_Pipelines_6.set('fieldAliases', {'fid': 'fid', 'Pipe_ID': 'Pipe_ID', 'Line_Status': 'Line_Status', });
lyr_IoT_Cyber_Sensors_7.set('fieldAliases', {'fid': 'fid', 'Sensor_ID': 'Sensor_ID', 'Sensor_Status': 'Sensor_Status', });
lyr__0.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'name': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'solar': 'TextEdit', });
lyr__1.set('fieldImages', {'OBJECTID': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'LANDSEA_': 'TextEdit', 'LANDSEA_ID': 'TextEdit', 'SURFACE': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr__2.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr__3.set('fieldImages', {'OBJECTID': 'TextEdit', 'THEME': 'TextEdit', 'ENTITY': 'TextEdit', 'FACC': 'TextEdit', 'STDB': 'TextEdit', 'SLS': 'Range', 'USE': 'Range', 'ACC': 'Range', 'BST': 'Range', 'WTI': 'Range', 'Shape_Leng': 'TextEdit', });
lyr_Eastern_water_ShieldDesalination_Plants_4.set('fieldImages', {'fid': 'TextEdit', 'Plant_ID': 'TextEdit', 'Plant_Name': 'TextEdit', 'Lat': 'TextEdit', 'Lon': 'TextEdit', 'Water_Output_M3': 'Range', 'Cyber_Status': 'TextEdit', 'Emergency_Action': 'TextEdit', });
lyr_Strategic_Reservoirs_5.set('fieldImages', {'fid': 'TextEdit', 'Reservoir_ID': 'TextEdit', 'Reservoir_Name': 'TextEdit', 'Lat': 'TextEdit', 'Lon': 'TextEdit', 'Emergency_Action': 'TextEdit', });
lyr_Water_Pipelines_6.set('fieldImages', {'fid': 'TextEdit', 'Pipe_ID': 'TextEdit', 'Line_Status': 'TextEdit', });
lyr_IoT_Cyber_Sensors_7.set('fieldImages', {'fid': 'TextEdit', 'Sensor_ID': 'TextEdit', 'Sensor_Status': 'TextEdit', });
lyr__0.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'name': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'solar': 'no label', });
lyr__1.set('fieldLabels', {'OBJECTID': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', 'LANDSEA_': 'no label', 'LANDSEA_ID': 'no label', 'SURFACE': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr__2.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'Id': 'no label', 'Shape_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr__3.set('fieldLabels', {'OBJECTID': 'no label', 'THEME': 'no label', 'ENTITY': 'no label', 'FACC': 'no label', 'STDB': 'no label', 'SLS': 'no label', 'USE': 'no label', 'ACC': 'no label', 'BST': 'no label', 'WTI': 'no label', 'Shape_Leng': 'no label', });
lyr_Eastern_water_ShieldDesalination_Plants_4.set('fieldLabels', {'fid': 'hidden field', 'Plant_ID': 'inline label - always visible', 'Plant_Name': 'inline label - always visible', 'Lat': 'inline label - always visible', 'Lon': 'inline label - always visible', 'Water_Output_M3': 'inline label - always visible', 'Cyber_Status': 'inline label - always visible', 'Emergency_Action': 'inline label - always visible', });
lyr_Strategic_Reservoirs_5.set('fieldLabels', {'fid': 'hidden field', 'Reservoir_ID': 'inline label - always visible', 'Reservoir_Name': 'inline label - always visible', 'Lat': 'inline label - always visible', 'Lon': 'inline label - always visible', 'Emergency_Action': 'inline label - always visible', });
lyr_Water_Pipelines_6.set('fieldLabels', {'fid': 'hidden field', 'Pipe_ID': 'inline label - always visible', 'Line_Status': 'inline label - always visible', });
lyr_IoT_Cyber_Sensors_7.set('fieldLabels', {'fid': 'hidden field', 'Sensor_ID': 'inline label - always visible', 'Sensor_Status': 'inline label - always visible', });
lyr_IoT_Cyber_Sensors_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});