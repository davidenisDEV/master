import { Ghost, ScanLine, Table2, ScanFace, Scale } from 'lucide-react'

export const projects = [
 {icon:Ghost,repo:'Ghost-Cardapios', title:['Ghost Cardápios','Ghost Cardápios'], tech:'JavaScript · Chrome MV3',
 intro:['Distribuição automática de demandas entre pessoas de uma equipe.','Automatic assignment of tasks across a team.'],
 detail:['A extensão acompanha a fila e considera apenas demandas pendentes sem responsável. Antes de atribuir, verifica a carga de cada pessoa e preserva as atribuições existentes.','The extension watches the queue for unassigned pending tasks. It checks each person’s workload and leaves existing assignments intact.']},
 {icon:ScanLine,repo:'Ghost-Cardapios/blob/main/extrator.js',title:['Ghost Extractor','Ghost Extractor'],tech:'JavaScript · DOM · TSV',
 intro:['De cardápios digitais a dados prontos para revisão e importação.','From digital menus to structured data for review and import.'],
 detail:['Cada plataforma apresenta preços, tamanhos e adicionais de uma forma. O módulo usa leitores específicos para associar as opções ao produto correto e organizar o catálogo por categoria.','Each platform displays prices, sizes and extras differently. Platform-specific readers match options to the right product and group items by category.']},
 {icon:Table2,title:['Gestão Financeira','Personal Finance'],tech:'Google Sheets · API',repo:'PlanilhaFinanceira',
 intro:['Um painel para acompanhar despesas e receitas de diferentes fontes.','A dashboard for expenses and multiple income streams.'],
 detail:['A interface permite registrar lançamentos e filtrar por pessoa. A planilha compartilhada continua disponível para quem prefere trabalhar diretamente com as linhas e colunas.','The interface supports new entries and per-person filters. The shared spreadsheet remains available for anyone who prefers working with rows and columns.']},
 {icon:ScanFace,title:['Reconhecimento Facial','Facial Recognition'],tech:'Python · Flask · Tkinter',
 intro:['Protótipo para organizar o cadastro e a identificação de pessoas.','A prototype for managing enrollment and identification.'],
 detail:['O projeto reúne captura de imagens, registro de tentativas e exportação para Excel. Imagens e registros pessoais ficam fora do portfólio.','The prototype combines image capture, attempt logging and Excel export. Personal images and records are excluded here.']},
 {icon:Scale,title:['Celedonio Advocacia','Celedonio Advocacia'],tech:'Next.js · TypeScript · Tailwind',repo:'CeledonioAdvg',url:'https://celedonioadvocacia.com.br/',
 intro:['Site institucional com caminhos de contato por área jurídica.','A law firm website with contact paths by practice area.'],
 detail:['Organizei os serviços do escritório em páginas que ajudam o visitante a identificar sua necessidade e entrar em contato com a equipe.','I organized the firm’s services into pages that help visitors identify their needs and contact the team.']}
]
