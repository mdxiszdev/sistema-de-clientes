import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner ler = new Scanner(System.in);
        int opcao;

        String[] clientes = new String[5];
        int[] idades = new int[5];
        String[] cpf = new String[5];
        String[] endereco = new String[5];
        String[] cidade = new String[5];

        int contador = 0;

        do {
            System.out.println("\n=== MENU ===");
            System.out.println("1 - Cadastrar Cliente");
            System.out.println("2 - Listar Clientes");
            System.out.println("3 - Buscar Cliente");
            System.out.println("4 - Sair");
            System.out.print("Escolha uma opção: ");

            opcao = ler.nextInt();
            ler.nextLine();

            switch (opcao) {

                case 1:
                    if (contador < 5) {

                        System.out.print("Digite seu nome: ");
                        clientes[contador] = ler.nextLine();

                        System.out.print("Digite sua idade: ");
                        idades[contador] = ler.nextInt();
                        ler.nextLine();

                        System.out.print("Digite seu CPF: ");
                        cpf[contador] = ler.nextLine();

                        System.out.print("Digite seu endereço: ");
                        endereco[contador] = ler.nextLine();

                        System.out.print("Digite sua cidade: ");
                        cidade[contador] = ler.nextLine();

                        contador++;
                        System.out.println("Cliente cadastrado!");

                    } else {
                        System.out.println("Limite de clientes atingido!");
                    }
                    break;

                case 2:
                    System.out.println("-- Lista de clientes --");

                    if (contador == 0) {
                        System.out.println("Nenhum cliente cadastrado!");
                    } else {
                        for (int i = 0; i < contador; i++) {
                            System.out.println("Nome: " + clientes[i]);
                            System.out.println("Idade: " + idades[i]);
                            System.out.println("CPF: " + cpf[i]);
                            System.out.println("Endereço: " + endereco[i]);
                            System.out.println("Cidade: " + cidade[i]);
                            System.out.println("-------------------");
                        }
                    }
                    break;

                case 3:
                    System.out.print("Digite o nome para buscar: ");
                    String busca = ler.nextLine();

                    boolean encontrado = false;

                    for (int i = 0; i < contador; i++) {
                        if (clientes[i].equalsIgnoreCase(busca)) {
                            System.out.println("Encontrado!");
                            System.out.println("Nome: " + clientes[i]);
                            System.out.println("Idade: " + idades[i]);
                            System.out.println("CPF: " + cpf[i]);
                            System.out.println("Endereço: " + endereco[i]);
                            System.out.println("Cidade: " + cidade[i]);

                            encontrado = true;
                            break;
                        }
                    }

                    if (!encontrado) {
                        System.out.println("Cliente não encontrado!");
                    }
                    break;

                case 4:
                    System.out.println("Saindo...");
                    break;

                default:
                    System.out.println("Opção inválida!");
            }

        } while (opcao != 4);

        ler.close();
    }
}