
export interface Referencia {
    id:         number;
    profesor:{
    nombre:     string;
    facultad:   string;
    promedio:   number;
},
    texto:      string;
    fechahora?: number | null; // Permitir que sea opcional o nulo
    puntaje:    number;
}