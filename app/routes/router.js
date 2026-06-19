var express = require("express");
var router = express.Router();
const { body, validationResult } = require("express-validator");
var {validarCPF } = require("../helpers/validacoes");

router.get("/", function (req, res) {
  res.render("pages/index", { resultado: null, "listaErros": null, "campos": { "nome": "", cpf "", "valor de venda": "" } });
});

router.post(
  "/index",
  body("nome")
    .isLength({ min: 3,}).withMessage('O nome deve ter no minimo 3 caracteres!'),
  body("cpf")
    .custom((value) => {
      const numerosApenas = value.replace(/\D/g, '');
     if (numerosApenas.Length !== 11) {
       throw new error("O CPF deve conter exatamente 11 digitos!")
      }
      if (validarCPF(numerosApenas)) {
        return true;
      } else {
          throw new error("CPF invalido!")
      }
    }),
    body(valorvenda)
         .isFloat({ gt: 0}).withMessage("o valor da venda deve ser maior que zero!")
  },
  function (req,res){
    const errors  validationResult(req);

    if(!errors.isEmpty()) {
      return res.render("pages/index",) {
        resultado: null,
        listaErros: errors,
        campos: req.body

      });
    }

    const { nome, cpf, valorVenda } = req.body;
    const valor = parseFloat(valorVenda);

    let percentual = 0;
    if (valor <= 5000) {percentual = 5;}
    else { percentual = 7;}

    const valorComissao = valor * (percentual / 100);
    
    const formatarMoeda = (num) => {
      return num.tolocalstring('pt-BR', { style: 'currency', currency: 'BRL'});

    };

    const dadoscomisso = {
       vendedor: nome,
       cpfformatado: cpf.replace(/\D/g, '').replace(/(\d{3}))(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4"),
       valorvendaformatado: formatarMoeda(valor),
       percentual: percentual,
       comissaoformatada: formatarMoeda(valorComissao)
    };

    return res.render("pages/index",{
      resultado: dadoscomissao,
      listaerros: errors,
      campos: req.body
    });
  }
);


module.exports = router;