function mascara_telefone ()
        {
         var tel = document.getElementById("TELEFONE").value
            console.log(tel)
          tel=tel.slice(0,14)
            console.log(tel)
          document.getElementById("TELEFONE").value=tel
     tel=document.getElementById("TELEFONE").value.slice(0,10)
            console.log(tel)
           
            var tel_formatado = document.getElementById("TELEFONE").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0]!=undefined)
                {
                    document.getElementById("TELEFONE").value="("+tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("TELEFONE").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("TELEFONE").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }
        }

function mascara_cpf()
        { var cpf_formatado = document.getElementById("CPF").value
            if (cpf_formatado[3]!=".")
            {
                if (cpf_formatado[3]!=undefined)
                {
                    document.getElementById("CPF").value=cpf_formatado.slice(0,3)+"."+cpf_formatado[3];
                }
            }
        
            if (cpf_formatado[7]!=".")
            {
                if(cpf_formatado[7]!=undefined)
                {
                    document.getElementById("CPF").value=cpf_formatado.slice(0,7)+"."+cpf_formatado[7]
                }
            }

            if (cpf_formatado[11]!="-")
            {
                if(cpf_formatado[11]!=undefined)
                {
                    document.getElementById("CPF").value=cpf_formatado.slice(0,11)+"-"+cpf_formatado[11]
                }
            } 
        }

function mascara_cep()
        { var cep_formatado = document.getElementById("CEP").value
            if (cep_formatado[2]!=".")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("CEP").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
                }
            }
        
            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("CEP").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
                }
            }
        }

function mascara_cnpj()
        { var cnpj_formatado = document.getElementById("CNPJ").value
            if (cnpj_formatado[2]!=".")
            {
                if (cnpj_formatado[2]!=undefined)
                {
                    document.getElementById("CNPJ").value=cnpj_formatado.slice(0,2)+"."+cnpj_formatado[2];
                }
            }
        
            if (cnpj_formatado[6]!=".")
            {
                if(cnpj_formatado[6]!=undefined)
                {
                    document.getElementById("CNPJ").value=cnpj_formatado.slice(0,6)+"."+cnpj_formatado[6]
                }
            }

            if (cnpj_formatado[10]!="/")
            {
                if(cnpj_formatado[10]!=undefined)
                {
                    document.getElementById("CNPJ").value=cnpj_formatado.slice(0,10)+"/"+cnpj_formatado[10]
                }
            }

            if (cnpj_formatado[15]!="-")
            {
                if(cnpj_formatado[15]!=undefined)
                {
                    document.getElementById("CNPJ").value=cnpj_formatado.slice(0,15)+"-"+cnpj_formatado[15]                    
                }
            }
        }

function mascara_codigo()
        { var codigo_formatado = document.getElementById("CODIGO").value
            if (codigo_formatado[2]!="_")
            {
                if (codigo_formatado[2]!=undefined)
                {
                    document.getElementById("CODIGO").value=codigo_formatado.slice(0,2)+"_"+codigo_formatado[2];
                }
            }

            if (codigo_formatado[6]!="/")
                {
                    if (codigo_formatado[6]!=undefined)
                    {
                        document.getElementById("CODIGO").value=codigo_formatado.slice(0,6)+"/"+codigo_formatado[6];
                    }
                }

                if (codigo_formatado[7]!="/")
                    {
                        if (codigo_formatado[7]!=undefined)
                        {
                            document.getElementById("CODIGO").value=codigo_formatado.slice(0,7)+"/"+codigo_formatado[7];
                        }
                    }

            if (codigo_formatado[11]!="-")
                {
                        if (codigo_formatado[11]!=undefined)
                        {
                            document.getElementById("CODIGO").value=codigo_formatado.slice(0,11)+"-"+codigo_formatado[11];
                        }
                }

                if (codigo_formatado[15]!=".")
                    {
                            if (codigo_formatado[15]!=undefined)
                            {
                                document.getElementById("CODIGO").value=codigo_formatado.slice(0,15)+"."+codigo_formatado[15];
                            }
                    }

                    if (codigo_formatado[17]!=".")
                        {
                                if (codigo_formatado[17]!=undefined)
                                {
                                    document.getElementById("CODIGO").value=codigo_formatado.slice(0,17)+"."+codigo_formatado[17];
                                }
                        }
        
        }