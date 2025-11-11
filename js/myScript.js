class Divisas {
    constructor(monto, origen, destino) {
        this.monto = monto;
        this.origen = origen;
        this.destino = destino;
        this.tasas = {
            'USD': 1.00, 
            'EUR': 0.92, 
            'MXN': 17.00, 
            'CAD': 1.37  
        };
        this.simbolos = {
            'USD': '$',
            'EUR': '€',
            'MXN': '$',
            'CAD': 'C$'
        };
    }

    convertir() {
        const montoEnUSD = this.monto / this.tasas[this.origen];
        
        const resultado = montoEnUSD * this.tasas[this.destino];
        
        return resultado.toFixed(2);
    }

    generarResumen() {
        const montoConvertido = this.convertir();
        const simboloDestino = this.simbolos[this.destino];
        
        return `Monto Origen: <strong>${this.monto.toFixed(2)} ${this.origen}</strong> <br><br>
            Monto Destino: <strong>${simboloDestino} ${montoConvertido} ${this.destino}</strong>
            `;
    }
}

document.getElementById('forma').addEventListener("submit", function (e) {
    e.preventDefault();

    const monto = parseFloat(document.getElementById("monto").value);
    const origen = document.getElementById("monedaOrigen").value;
    const destino = document.getElementById("monedaDestino").value;

    if (origen === destino) {
        document.getElementById("resumen").innerHTML = "Selecciona monedas de origen y destino distintas.";
        return;
    }

    const objDivisas = new Divisas(monto, origen, destino);

    document.getElementById("resumen").innerHTML = objDivisas.generarResumen();
});