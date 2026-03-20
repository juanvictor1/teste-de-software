//casos de testes 

//importar modulo da função par

const ehPar = require("./par");

//definir casos de teste

test("2 deve ser par", ()=>{
    expect(ehPar(2)).toBe(true);
});

test("1 deve ser impar", ()=>{
    expect(ehPar(1)).toBe(false);
});

test("-2 deve ser par", ()=>{
    expect(ehPar(-2)).toBe(true);
});

test("-1 deve ser impar", ()=>{
    expect(ehPar(-1)).toBe(false);
});

test("0 deve ser par", ()=>{
    expect(ehPar(0)).toBe(true);
});