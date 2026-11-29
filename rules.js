'use strict';
// Additional heuristics. Masked source excludes ordinary comments and strings.
const extraRules = [
[/\bif\s*\(\s*([\w]+)\s*==\s*\1\s*\)/,'practice','Comparación consigo mismo','Puede ser constante, salvo casos especiales como NaN.','Comparar los valores que exige el requisito.','media'],
[/\b(?:while\s*\(\s*true\s*\)|while\s+True\s*:|for\s*\(\s*;\s*;\s*\))/,'practice','Bucle sin condición de salida visible','Puede ser intencional; revisar las salidas del bucle.','Verificar break, retorno o cancelación.','media'],
[/\b(?:\w+)\s*\*\s*1\b(?![.\d])/,'practice','Multiplicación por uno','Puede ser redundante para valores numéricos; los tipos importan.','Simplificar solo si conserva tipos y comportamiento.','baja'],
[/\b(?:\w+)\s*\/\s*1\b(?![.\d])/,'practice','División por uno','Puede ser redundante, pero puede cambiar el tipo.','Verificar semántica antes de simplificar.','baja'],
[/\b(?:except\s+Exception\s*:|catch\s*\(\s*Exception\b)/,'practice','Captura amplia de excepciones','Puede ocultar causas concretas.','Capturar excepciones específicas cuando sea viable.','media'],
[/\b(?:gets|strcpy|sprintf)\s*\(/,'error','Operación C potencialmente insegura','Puede carecer de control de límites.','Verificar tamaño y usar alternativas con límites.','alta',['Otro','C','C++']],
[/\b(?:document\.write|\.innerHTML\s*=)/,'error','Inserción HTML potencialmente insegura','Si recibe datos externos puede introducir XSS.','Usar textContent o sanitización apropiada.','alta',['JavaScript']],
[/\b(?:pickle\.loads?|yaml\.load)\s*\(/,'error','Deserialización potencialmente insegura','Datos no confiables pueden provocar ejecución no deseada.','Usar formatos seguros y validar el origen.','alta',['Python']],
[/\b(?:os\.system|subprocess\.(?:call|run|Popen))\s*\(/,'practice','Ejecución de comandos','Revisar si los argumentos contienen entradas no confiables.','Usar argumentos separados y evitar shell cuando sea posible.','media',['Python']],
[/\b(?:debugger)\s*;/,'practice','Punto de depuración','Puede interrumpir el flujo en producción.','Retirar si no es intencional.','baja',['JavaScript']],
[/\b(?:except\s+\w+\s*:\s*pass\b)/,'practice','Excepción ignorada','Puede ocultar un fallo.','Registrar, gestionar o propagar.','media',['Python']]
];
function extraInspect(original,lines,lang,add){
 const clean=lines.join('\n'); const refs=new Map();
 for(const m of clean.matchAll(/[A-Za-z_$][\w$]*/g))refs.set(m[0],(refs.get(m[0])||0)+1);
 const seen=new Map();
 for(let i=0;i<lines.length;i++){
  const line=lines[i],raw=original[i];
  if(/\b(?:password|passwd|api[_-]?key|secret|token)\s*[:=]\s*["'][^"']{4,}["']/i.test(raw)&&/\b(?:password|passwd|api[_-]?key|secret|token)\s*[:=]/i.test(line))add(i,'error','Posible secreto incorporado','Una credencial literal podría quedar expuesta.','Retirar del código, rotar si es real y gestionar secretos fuera del repositorio.','alta');
  if(lang==='Python'){const m=line.match(/^\s+([A-Za-z_]\w*)\s*=(?!=)/);if(m&&refs.get(m[1])===1)add(i,'practice','Posible variable sin uso','No se encontraron otras referencias textuales.','Verificar alcance y efectos de la asignación.','media');}
  const trimmed=line.trim();if(trimmed.length>25&&/^[\w$.]+\s*\(/.test(trimmed)&&trimmed.endsWith(';')){if(seen.has(trimmed))add(i,'practice','Instrucción repetida','Coincide textualmente con la línea '+(seen.get(trimmed)+1)+'. Puede ser deliberada.','Revisar si la repetición es necesaria.','baja');else seen.set(trimmed,i);}
  if(/\b(?:SELECT|INSERT|UPDATE|DELETE)\b/i.test(raw)&&/['"]\s*\+\s*\w/.test(raw))add(i,'error','Posible SQL construido por concatenación','Si el valor es externo, podría existir inyección SQL.','Utilizar consultas parametrizadas.','alta');
 }
}
