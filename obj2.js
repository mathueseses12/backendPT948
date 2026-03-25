let carro ={
    marca: 'nissan',
    modelo: 'kicks',
    ano: 2002,

    ligar: function(){
        console.log('carro ligou');
    },
    mostrarInfo: function(){
        console.log(`marca ${this.marca} \nmodelo ${this.modelo} \nanos${this.ano}`)
    }
};
carro.ligar();
carro.mostrarInfo();