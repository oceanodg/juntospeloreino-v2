/* =========================================================
   Juntos pelo Reino — traduções (PT, EN, ES, FR)
   Cada linha: [português, inglês, espanhol, francês]
   Para mudar um texto traduzido, edite a coluna do idioma.
   ========================================================= */
(function () {
  const IDIOMAS = ['pt', 'en', 'es', 'fr'];
  const T = [
    // cabeçalho e topo
    ['Onde estamos', 'Where we are', 'Dónde estamos', 'Où nous sommes'],
    ['Transparência', 'Transparency', 'Transparencia', 'Transparence'],
    ['Ser mantenedor', 'Become a supporter', 'Ser donante', 'Devenir donateur'],
    ['Um projeto da igreja Oceano da Graça', 'A project of Oceano da Graça church', 'Un proyecto de la iglesia Oceano da Graça', 'Un projet de l’église Oceano da Graça'],
    ['Sua doação alimenta uma criança.', 'Your gift feeds a child.', 'Tu donación alimenta a un niño.', 'Votre don nourrit un enfant.'],
    ['O Juntos pelo Reino une homens e mulheres de Deus, empresários e parceiros para investir na expansão das nossas igrejas e missões em Guiné-Bissau e em Nampula, Moçambique.',
     'Juntos pelo Reino brings together men and women of God, business owners and partners to invest in growing our churches and missions in Guinea-Bissau and in Nampula, Mozambique.',
     'Juntos pelo Reino une a hombres y mujeres de Dios, empresarios y aliados para invertir en la expansión de nuestras iglesias y misiones en Guinea-Bisáu y en Nampula, Mozambique.',
     'Juntos pelo Reino réunit des hommes et des femmes de Dieu, des entrepreneurs et des partenaires pour investir dans l’expansion de nos églises et de nos missions en Guinée-Bissau et à Nampula, au Mozambique.'],
    ['Assistir vídeo', 'Watch video', 'Ver video', 'Voir la vidéo'],
    // números
    ['1.000', '1,000', '1.000', '1 000'],
    ['crianças alimentadas por semana', 'children fed every week', 'niños alimentados por semana', 'enfants nourris chaque semaine'],
    ['refeições por semana', 'meals per week', 'comidas por semana', 'repas par semaine'],
    ['países atendidos', 'countries served', 'países atendidos', 'pays soutenus'],
    ['início do projeto', 'project started', 'inicio del proyecto', 'début du projet'],
    ['Realização', 'Brought to you by', 'Realización', 'Réalisation'],
    // vídeo e galeria
    ['Saiba mais sobre o projeto', 'Learn more about the project', 'Conoce más sobre el proyecto', 'En savoir plus sur le projet'],
    ['Conheça os campus, as pessoas e as histórias por trás do Juntos pelo Reino.', 'Meet the campuses, the people and the stories behind Juntos pelo Reino.', 'Conoce los campus, las personas y las historias detrás de Juntos pelo Reino.', 'Découvrez les campus, les personnes et les histoires derrière Juntos pelo Reino.'],
    ['Missão Moçambique — Juntos pelo Reino', 'Mozambique Mission — Juntos pelo Reino', 'Misión Mozambique — Juntos pelo Reino', 'Mission Mozambique — Juntos pelo Reino'],
    ['Pr. Sinval de Souza', 'Pastor Sinval de Souza', 'Pastor Sinval de Souza', 'Pasteur Sinval de Souza'],
    ['· Pr. Sinval de Souza', '· Pastor Sinval de Souza', '· Pastor Sinval de Souza', '· Pasteur Sinval de Souza'],
    ['Moçambique 2026', 'Mozambique 2026', 'Mozambique 2026', 'Mozambique 2026'],
    ['Missão Guiné-Bissau', 'Guinea-Bissau Mission', 'Misión Guinea-Bisáu', 'Mission Guinée-Bissau'],
    ['Especial Guiné-Bissau', 'Guinea-Bissau Special', 'Especial Guinea-Bisáu', 'Spécial Guinée-Bissau'],
    ['Assistir o vídeo no YouTube', 'Watch the video on YouTube', 'Ver el video en YouTube', 'Voir la vidéo sur YouTube'],
    ['Mais vídeos do projeto', 'More project videos', 'Más videos del proyecto', 'Plus de vidéos du projet'],
    // Instagram
    ['Acompanhe as missões pelo nosso Instagram', 'Follow the missions on our Instagram', 'Sigue las misiones en nuestro Instagram', 'Suivez les missions sur notre Instagram'],
    ['Ver todos no Instagram →', 'See all on Instagram →', 'Ver todos en Instagram →', 'Tout voir sur Instagram →'],
    ['Episódio 1', 'Episode 1', 'Episodio 1', 'Épisode 1'],
    ['Episódio 2', 'Episode 2', 'Episodio 2', 'Épisode 2'],
    ['Episódio 3', 'Episode 3', 'Episodio 3', 'Épisode 3'],
    ['Lugares que quase não aparecem', 'Places that are rarely seen', 'Lugares que casi no aparecen', 'Des lieux qu’on ne voit presque jamais'],
    ['A Oceano da Graça chega a Moçambique para levar comida, água, cuidado e esperança.', 'Oceano da Graça arrives in Mozambique to bring food, water, care and hope.', 'Oceano da Graça llega a Mozambique para llevar comida, agua, cuidado y esperanza.', 'Oceano da Graça arrive au Mozambique pour apporter nourriture, eau, soins et espoir.'],
    ['A história de Manoela', 'Manoela’s story', 'La historia de Manoela', 'L’histoire de Manoela'],
    ['Como o encontro com Cristo mudou a forma como ela se enxerga.', 'How meeting Christ changed the way she sees herself.', 'Cómo el encuentro con Cristo cambió la forma en que se ve a sí misma.', 'Comment la rencontre avec le Christ a changé son regard sur elle-même.'],
    ['De Guiné-Bissau a Maratane', 'From Guinea-Bissau to Maratane', 'De Guinea-Bisáu a Maratane', 'De la Guinée-Bissau à Maratane'],
    ['O próximo desafio: poço artesiano, alimentação para 600 crianças, templo e escola.', 'The next challenge: a well, food for 600 children, a church building and a school.', 'El próximo desafío: un pozo, alimentación para 600 niños, templo y escuela.', 'Le prochain défi : un puits, des repas pour 600 enfants, un temple et une école.'],
    ['Assistir o episódio 1 no Instagram', 'Watch episode 1 on Instagram', 'Ver el episodio 1 en Instagram', 'Voir l’épisode 1 sur Instagram'],
    ['Assistir o episódio 2 no Instagram', 'Watch episode 2 on Instagram', 'Ver el episodio 2 en Instagram', 'Voir l’épisode 2 sur Instagram'],
    ['Assistir o episódio 3 no Instagram', 'Watch episode 3 on Instagram', 'Ver el episodio 3 en Instagram', 'Voir l’épisode 3 sur Instagram'],
    // Em campo
    ['Em campo', 'In the field', 'En el campo', 'Sur le terrain'],
    ['Retratos da Aldeia de Maratane, em Nampula.', 'Portraits from the village of Maratane, in Nampula.', 'Retratos de la aldea de Maratane, en Nampula.', 'Portraits du village de Maratane, à Nampula.'],
    ['O templo atual, em dia de encontro', 'The current church building on a meeting day', 'El templo actual, en día de reunión', 'Le temple actuel, un jour de rassemblement'],
    ['Arroz e feijão, quarta e sábado', 'Rice and beans, Wednesdays and Saturdays', 'Arroz y frijoles, miércoles y sábado', 'Riz et haricots, le mercredi et le samedi'],
    ['Quem come, divide', 'Those who eat, share', 'Quien come, comparte', 'Qui mange partage'],
    ['Aldeia de Maratane', 'Maratane village', 'Aldea de Maratane', 'Village de Maratane'],
    ['Criança é criança em qualquer lugar', 'A child is a child anywhere', 'Un niño es un niño en cualquier lugar', 'Un enfant reste un enfant, partout'],
    ['Menino de olhos fechados e mãos unidas em oração, entre outras crianças reunidas na aldeia de Maratane', 'Boy with eyes closed and hands together in prayer, among other children gathered in the village of Maratane', 'Niño con los ojos cerrados y las manos juntas en oración, entre otros niños reunidos en la aldea de Maratane', 'Garçon les yeux fermés et les mains jointes en prière, parmi d’autres enfants réunis au village de Maratane'],
    ['Centenas de crianças reunidas dentro do templo de paredes de barro e cobertura de bambu', 'Hundreds of children gathered inside the mud-walled, bamboo-roofed church', 'Cientos de niños reunidos dentro del templo de paredes de barro y techo de bambú', 'Des centaines d’enfants réunis dans le temple aux murs de terre et au toit de bambou'],
    ['Crianças segurando pratos com arroz e feijão no dia da distribuição', 'Children holding plates of rice and beans on distribution day', 'Niños sosteniendo platos de arroz y frijoles el día de la distribución', 'Enfants tenant des assiettes de riz et de haricots le jour de la distribution'],
    ['Menina sentada segurando um bebê ao lado de um prato de comida', 'Girl sitting and holding a baby next to a plate of food', 'Niña sentada sosteniendo a un bebé junto a un plato de comida', 'Fillette assise tenant un bébé à côté d’une assiette de nourriture'],
    ['Mulher caminha carregando uma criança por um caminho de terra na aldeia', 'Woman walking with a child along a dirt path in the village', 'Mujer camina cargando a un niño por un camino de tierra en la aldea', 'Femme marchant avec un enfant sur un chemin de terre du village'],
    ['Menina sorrindo entre outras crianças sentadas em cadeiras coloridas', 'Girl smiling among other children sitting on colorful chairs', 'Niña sonriendo entre otros niños sentados en sillas de colores', 'Fillette souriante parmi d’autres enfants assis sur des chaises colorées'],
    // Onde estamos (mapa)
    ['Toque num campo e veja o que fazemos e o que é urgente.', 'Tap a field to see what we do and what is urgent.', 'Toca un campo y mira lo que hacemos y lo que es urgente.', 'Touchez un terrain pour voir ce que nous faisons et ce qui est urgent.'],
    ['Visão geral', 'Overview', 'Visión general', 'Vue d’ensemble'],
    ['Guiné-Bissau', 'Guinea-Bissau', 'Guinea-Bisáu', 'Guinée-Bissau'],
    ['Mapa da África', 'Map of Africa', 'Mapa de África', 'Carte de l’Afrique'],
    ['ÁFRICA', 'AFRICA', 'ÁFRICA', 'AFRIQUE'],
    ['· Moçambique', '· Mozambique', '· Mozambique', '· Mozambique'],
    ['Moçambique', 'Mozambique', 'Mozambique', 'Mozambique'],
    ['Mapa da África com Guiné-Bissau e Moçambique em destaque', 'Map of Africa with Guinea-Bissau and Mozambique highlighted', 'Mapa de África con Guinea-Bisáu y Mozambique destacados', 'Carte de l’Afrique avec la Guinée-Bissau et le Mozambique en évidence'],
    ['Ver dados de Guiné-Bissau', 'See Guinea-Bissau details', 'Ver datos de Guinea-Bisáu', 'Voir les données de la Guinée-Bissau'],
    ['Ver dados de Moçambique, campo de Nampula', 'See Mozambique details, Nampula field', 'Ver datos de Mozambique, campo de Nampula', 'Voir les données du Mozambique, terrain de Nampula'],
    ['Dois campos, uma urgência', 'Two fields, one urgent need', 'Dos campos, una urgencia', 'Deux terrains, une urgence'],
    ['Toque em Guiné-Bissau ou Nampula para ver os detalhes.', 'Tap Guinea-Bissau or Nampula to see the details.', 'Toca Guinea-Bisáu o Nampula para ver los detalles.', 'Touchez Guinée-Bissau ou Nampula pour voir les détails.'],
    ['Urgente', 'Urgent', 'Urgente', 'Urgent'],
    ['Novo templo em Maratane', 'New church building in Maratane', 'Nuevo templo en Maratane', 'Nouveau temple à Maratane'],
    ['Risco estrutural no prédio atual, em Nampula.', 'The current building in Nampula is structurally unsafe.', 'Riesgo estructural en el edificio actual, en Nampula.', 'Risque structurel dans le bâtiment actuel, à Nampula.'],
    ['Apoiar a urgência', 'Support the urgent need', 'Apoyar la urgencia', 'Soutenir l’urgence'],
    ['← Voltar ao painel geral', '← Back to overview', '← Volver a la visión general', '← Retour à la vue d’ensemble'],
    ['Onde tudo começou', 'Where it all began', 'Donde todo comenzó', 'Là où tout a commencé'],
    ['Baio-Negado e Bissau', 'Baio-Negado and Bissau', 'Baio-Negado y Bisáu', 'Baio-Negado et Bissau'],
    ['1.000+', '1,000+', '1.000+', '1 000+'],
    ['pessoas com acesso a água potável', 'people with access to clean water', 'personas con acceso a agua potable', 'personnes ayant accès à l’eau potable'],
    ['das crianças em pobreza alimentar grave (UNICEF)', 'of children in severe food poverty (UNICEF)', 'de los niños en pobreza alimentaria grave (UNICEF)', 'des enfants en grave pauvreté alimentaire (UNICEF)'],
    ['O que estamos fazendo', 'What we are doing', 'Lo que estamos haciendo', 'Ce que nous faisons'],
    ['Alimentação semanal', 'Weekly meals', 'Alimentación semanal', 'Repas hebdomadaires'],
    ['Bolsas universitárias', 'University scholarships', 'Becas universitarias', 'Bourses universitaires'],
    ['Poço e templo na aldeia', 'Village well and church building', 'Pozo y templo en la aldea', 'Puits et temple au village'],
    ['— entregues', '— completed', '— entregados', '— livrés'],
    ['Próximas necessidades', 'Next needs', 'Próximas necesidades', 'Prochains besoins'],
    ['Escola em Baio-Negado', 'School in Baio-Negado', 'Escuela en Baio-Negado', 'École à Baio-Negado'],
    ['Terreno e templo em Bissau', 'Land and church building in Bissau', 'Terreno y templo en Bisáu', 'Terrain et temple à Bissau'],
    ['Apoiar Guiné-Bissau', 'Support Guinea-Bissau', 'Apoyar Guinea-Bisáu', 'Soutenir la Guinée-Bissau'],
    ['A frente mais nova', 'Our newest field', 'El frente más nuevo', 'Notre terrain le plus récent'],
    ['Nampula, Moçambique', 'Nampula, Mozambique', 'Nampula, Mozambique', 'Nampula, Mozambique'],
    ['13 mi', '13M', '13 M', '13 M'],
    ['crianças em situação de pobreza no país (UNICEF)', 'children living in poverty in the country (UNICEF)', 'niños en situación de pobreza en el país (UNICEF)', 'enfants vivant dans la pauvreté dans le pays (UNICEF)'],
    ['em pobreza monetária ou multidimensional (UNICEF)', 'in monetary or multidimensional poverty (UNICEF)', 'en pobreza monetaria o multidimensional (UNICEF)', 'en pauvreté monétaire ou multidimensionnelle (UNICEF)'],
    ['O prédio atual tem risco estrutural.', 'The current building is structurally unsafe.', 'El edificio actual tiene riesgo estructural.', 'Le bâtiment actuel présente un risque structurel.'],
    ['Alimentação', 'Meals', 'Alimentación', 'Repas'],
    ['— duas vezes por semana', '— twice a week', '— dos veces por semana', '— deux fois par semaine'],
    ['Poço artesiano em Maratane', 'Well in Maratane', 'Pozo en Maratane', 'Puits à Maratane'],
    ['Apoiar Nampula', 'Support Nampula', 'Apoyar Nampula', 'Soutenir Nampula'],
    // doação
    ['Simulador de refeições', 'Meal calculator', 'Simulador de comidas', 'Simulateur de repas'],
    ['Veja quantas refeições o seu apoio pode oferecer', 'See how many meals your support can provide', 'Mira cuántas comidas puede ofrecer tu apoyo', 'Découvrez combien de repas votre soutien peut offrir'],
    ['Seja mantenedor', 'Become a monthly supporter', 'Conviértete en donante mensual', 'Devenez donateur mensuel'],
    ['Seja parte do que Deus está fazendo nas nações', 'Be part of what God is doing among the nations', 'Sé parte de lo que Dios está haciendo en las naciones', 'Prenez part à ce que Dieu fait parmi les nations'],
    ['Tudo entra num fundo único, aplicado onde cada mês mais precisa:', 'Everything goes into a single fund, used where each month needs it most:', 'Todo entra en un fondo único, aplicado donde cada mes más se necesita:', 'Tout est versé dans un fonds unique, utilisé là où chaque mois en a le plus besoin :'],
    ['45% alimentação', '45% food', '45% alimentación', '45 % nourriture'],
    ['25% construção', '25% construction', '25% construcción', '25 % construction'],
    ['10% água', '10% water', '10% agua', '10 % eau'],
    ['20% logística', '20% logistics', '20% logística', '20 % logistique'],
    ['45% alimentação, 25% construção, 10% água e infraestrutura, 20% logística', '45% food, 25% construction, 10% water and infrastructure, 20% logistics', '45% alimentación, 25% construcción, 10% agua e infraestructura, 20% logística', '45 % nourriture, 25 % construction, 10 % eau et infrastructures, 20 % logistique'],
    ['Mensal', 'Monthly', 'Mensual', 'Mensuel'],
    ['Única', 'One-time', 'Única', 'Ponctuel'],
    ['Outro valor', 'Other amount', 'Otro monto', 'Autre montant'],
    ['Ser mantenedor pelo WhatsApp', 'Become a supporter on WhatsApp', 'Ser donante por WhatsApp', 'Devenir donateur via WhatsApp'],
    ['Você fala direto com a secretaria da igreja, que envia os dados para a contribuição.', 'You talk directly with the church office, which sends you the details to give.', 'Hablas directamente con la secretaría de la iglesia, que te envía los datos para la contribución.', 'Vous échangez directement avec le secrétariat de l’église, qui vous envoie les informations pour donner.'],
    ['Escolher moeda', 'Choose currency', 'Elegir moneda', 'Choisir la devise'],
    ['Tipo de contribuição', 'Type of gift', 'Tipo de contribución', 'Type de don'],
    ['Escolher valor', 'Choose amount', 'Elegir monto', 'Choisir le montant'],
    ['Alterar contribuição', 'Change gift amount', 'Cambiar contribución', 'Modifier le don'],
    ['Câmbio de referência: US$ 1 = R$ 6 · € 1 = R$ 6,50', 'Reference rate: US$ 1 = R$ 6 · € 1 = R$ 6.50', 'Cambio de referencia: US$ 1 = R$ 6 · € 1 = R$ 6,50', 'Taux de référence : 1 US$ = 6 R$ · 1 € = 6,50 R$'],
    ['Quero ser mantenedor', 'I want to give', 'Quiero donar', 'Je veux donner'],
    ['Você conclui o pagamento em ambiente seguro, no Asaas ou no PayPal. Este site não recebe nem armazena dados de cartão ou documento.', 'You complete payment securely on Asaas or PayPal. This site never receives or stores card or ID details.', 'Completas el pago en un entorno seguro, en Asaas o PayPal. Este sitio no recibe ni guarda datos de tarjeta o documento.', 'Vous finalisez le paiement en toute sécurité sur Asaas ou PayPal. Ce site ne reçoit ni ne conserve aucune donnée de carte ou de document.'],
    ['Prefere falar com a secretaria? Chamar no WhatsApp', 'Prefer to talk to the church office? Message us on WhatsApp', '¿Prefieres hablar con la secretaría? Escríbenos por WhatsApp', 'Vous préférez parler au secrétariat ? Écrivez-nous sur WhatsApp'],
    ['Possui CPF ou CNPJ?', 'Do you have a Brazilian CPF or CNPJ?', '¿Tienes CPF o CNPJ (Brasil)?', 'Avez-vous un CPF ou CNPJ (Brésil) ?'],
    ['Sim, tenho CPF ou CNPJ', 'Yes, I have a CPF or CNPJ', 'Sí, tengo CPF o CNPJ', 'Oui, j’ai un CPF ou CNPJ'],
    ['Pix, boleto ou cartão pelo Asaas', 'Pix, boleto or card via Asaas', 'Pix, boleto o tarjeta por Asaas', 'Pix, boleto ou carte via Asaas'],
    ['Não, estou fora do Brasil', 'No, I live outside Brazil', 'No, vivo fuera de Brasil', 'Non, je vis hors du Brésil'],
    ['Cartão internacional pelo PayPal', 'International card via PayPal', 'Tarjeta internacional por PayPal', 'Carte internationale via PayPal'],
    ['Fechar', 'Close', 'Cerrar', 'Fermer'],
    // transparência
    ['Posso escolher para onde vai minha doação?', 'Can I choose where my gift goes?', '¿Puedo elegir a dónde va mi donación?', 'Puis-je choisir où va mon don ?'],
    ['Você pode indicar uma preferência, mas os recursos são reunidos num fundo único e aplicados onde a necessidade for maior naquele mês.', 'You can state a preference, but funds are pooled into a single fund and used where the need is greatest that month.', 'Puedes indicar una preferencia, pero los recursos se reúnen en un fondo único y se aplican donde la necesidad sea mayor ese mes.', 'Vous pouvez indiquer une préférence, mais les fonds sont réunis dans un fonds unique et utilisés là où le besoin est le plus grand ce mois-là.'],
    ['Por que construir escolas?', 'Why build schools?', '¿Por qué construir escuelas?', 'Pourquoi construire des écoles ?'],
    ['Porque a comida resolve a fome de hoje, e a educação abre oportunidades para o futuro dessas crianças.', 'Because food solves today’s hunger, and education opens opportunities for these children’s future.', 'Porque la comida resuelve el hambre de hoy, y la educación abre oportunidades para el futuro de estos niños.', 'Parce que la nourriture répond à la faim d’aujourd’hui, et l’éducation ouvre des perspectives pour l’avenir de ces enfants.'],
    ['Por que a África?', 'Why Africa?', '¿Por qué África?', 'Pourquoi l’Afrique ?'],
    ['Pela comunidade organizada, por parceiros locais de confiança, pelo idioma em comum e porque o custo por refeição faz cada real render mais.', 'Because of the organized community, trusted local partners, a shared language (Portuguese), and because the low cost per meal makes every gift go further.', 'Por la comunidad organizada, por aliados locales de confianza, por el idioma en común (portugués) y porque el bajo costo por comida hace que cada donación rinda más.', 'Pour la communauté organisée, des partenaires locaux de confiance, une langue commune (le portugais) et parce que le faible coût par repas permet à chaque don d’aller plus loin.'],
    ['Como cancelo a contribuição mensal?', 'How do I cancel my monthly gift?', '¿Cómo cancelo la contribución mensual?', 'Comment annuler mon don mensuel ?'],
    ['A qualquer momento, pelo e-mail de confirmação da doação ou falando com a secretaria da igreja.', 'At any time, through your donation confirmation email or by contacting the church office.', 'En cualquier momento, desde el correo de confirmación de la donación o hablando con la secretaría de la iglesia.', 'À tout moment, via l’e-mail de confirmation du don ou en contactant le secrétariat de l’église.'],
    ['Preciso ser membro da igreja para contribuir?', 'Do I need to be a church member to give?', '¿Necesito ser miembro de la iglesia para contribuir?', 'Dois-je être membre de l’église pour donner ?'],
    ['Não. Qualquer pessoa pode apoiar o Juntos pelo Reino, sendo ou não membro da Igreja Oceano da Graça.', 'No. Anyone can support Juntos pelo Reino, whether or not they are a member of Oceano da Graça Church.', 'No. Cualquier persona puede apoyar Juntos pelo Reino, sea o no miembro de la Iglesia Oceano da Graça.', 'Non. Tout le monde peut soutenir Juntos pelo Reino, membre ou non de l’église Oceano da Graça.'],
    // parceria
    ['Sua empresa ou igreja quer ser parceira?', 'Would your company or church like to partner with us?', '¿Tu empresa o iglesia quiere ser aliada?', 'Votre entreprise ou votre église veut devenir partenaire ?'],
    ['Fale com a gente e descubra como participar do Juntos pelo Reino.', 'Get in touch and find out how to take part in Juntos pelo Reino.', 'Habla con nosotros y descubre cómo participar en Juntos pelo Reino.', 'Contactez-nous pour découvrir comment participer à Juntos pelo Reino.'],
    ['Falar no WhatsApp', 'Chat on WhatsApp', 'Hablar por WhatsApp', 'Écrire sur WhatsApp'],
    ['Entrar no canal', 'Join the channel', 'Unirse al canal', 'Rejoindre la chaîne'],
    // rodapé
    ['Nossos Campus', 'Our Campuses', 'Nuestros campus', 'Nos campus'],
    ['Links', 'Links', 'Enlaces', 'Liens'],
    ['Seja parceiro', 'Become a partner', 'Sé aliado', 'Devenir partenaire'],
    ['Prestação de contas', 'Financial reports', 'Rendición de cuentas', 'Rapports financiers'],
    ['Contato', 'Contact', 'Contacto', 'Contact'],
    ['Siga-nos', 'Follow us', 'Síguenos', 'Suivez-nous'],
    ['Instagram do Instituto Oceano', 'Instituto Oceano on Instagram', 'Instagram del Instituto Oceano', 'Instagram de l’Instituto Oceano'],
    ['Canal do WhatsApp', 'WhatsApp channel', 'Canal de WhatsApp', 'Chaîne WhatsApp'],
    ['Política de privacidade', 'Privacy policy', 'Política de privacidad', 'Politique de confidentialité'],
    ['Igreja Oceano da Graça', 'Oceano da Graça Church', 'Iglesia Oceano da Graça', 'Église Oceano da Graça'],
    ['© 2026 Igreja Oceano da Graça · Juntos pelo Reino', '© 2026 Oceano da Graça Church · Juntos pelo Reino', '© 2026 Iglesia Oceano da Graça · Juntos pelo Reino', '© 2026 Église Oceano da Graça · Juntos pelo Reino'],
    // privacidade
    ['Usamos cookies para medir as visitas e melhorar a página. Você escolhe se aceita.', 'We use cookies to measure visits and improve this page. It’s your choice.', 'Usamos cookies para medir las visitas y mejorar la página. Tú eliges si aceptas.', 'Nous utilisons des cookies pour mesurer les visites et améliorer la page. À vous de choisir.'],
    ['Só o essencial', 'Essential only', 'Solo lo esencial', 'L’essentiel seulement'],
    ['Aceitar', 'Accept', 'Aceptar', 'Accepter'],
    ['Aviso de privacidade', 'Privacy notice', 'Aviso de privacidad', 'Avis de confidentialité'],
    // copy nova (Copy do site — Juntos pelo Reino)
    ['Contribua com este sonho.', 'Be part of this dream.', 'Contribuye con este sueño.', 'Contribuez à ce rêve.'],
    ['Com qualquer valor, você ajuda a levar a Palavra de Deus a todas as cidades do Distrito Federal, de Guiné-Bissau e de Moçambique.', 'With any amount, you help take the Word of God to every city of Brazil’s Federal District, Guinea-Bissau and Mozambique.', 'Con cualquier monto, ayudas a llevar la Palabra de Dios a todas las ciudades del Distrito Federal de Brasil, de Guinea-Bisáu y de Mozambique.', 'Quel que soit le montant, vous aidez à porter la Parole de Dieu dans toutes les villes du District fédéral du Brésil, de Guinée-Bissau et du Mozambique.'],
    ['Toque para ouvir o Pr.', 'Tap to hear the pastor', 'Toca para oír al pastor', 'Écouter le pasteur'],
    ['Silenciar', 'Mute', 'Silenciar', 'Couper le son'],
    ['Assistir ao vídeo', 'Watch the video', 'Ver el video', 'Regarder la vidéo'],
    ['Posição do vídeo', 'Video position', 'Posición del video', 'Position de la vidéo'],
    ['Saiba mais sobre o projeto ↓', 'Learn more about the project ↓', 'Conoce más sobre el proyecto ↓', 'En savoir plus sur le projet ↓'],
    ['Uma decisão de amor', 'A decision of love', 'Una decisión de amor', 'Une décision d’amour'],
    ['“Ide por todo o mundo e pregai o evangelho a toda criatura.”', '“Go into all the world and preach the gospel to every creature.”', '“Id por todo el mundo y predicad el evangelio a toda criatura.”', '« Allez par tout le monde, et prêchez la bonne nouvelle à toute la création. »'],
    ['Marcos 16:15', 'Mark 16:15', 'Marcos 16:15', 'Marc 16:15'],
    ['Tudo começou com um chamado. O Juntos pelo Reino responde a ele de forma concreta: leva o Evangelho e cuida de quem precisa, com água limpa, um lugar para adorar e acesso à educação.', 'It all began with a calling. Juntos pelo Reino answers it in a concrete way: it brings the Gospel and cares for those in need, with clean water, a place to worship and access to education.', 'Todo comenzó con un llamado. Juntos pelo Reino lo responde de forma concreta: lleva el Evangelio y cuida de quien lo necesita, con agua limpia, un lugar para adorar y acceso a la educación.', 'Tout a commencé par un appel. Juntos pelo Reino y répond concrètement : il apporte l’Évangile et prend soin de ceux qui en ont besoin, avec de l’eau potable, un lieu de culte et l’accès à l’éducation.'],
    ['Construímos poços, templos e escolas que se tornam lugares de adoração, comunhão e vidas transformadas.', 'We build wells, churches and schools that become places of worship, fellowship and changed lives.', 'Construimos pozos, templos y escuelas que se convierten en lugares de adoración, comunión y vidas transformadas.', 'Nous construisons des puits, des temples et des écoles qui deviennent des lieux de culte, de communion et de vies transformées.'],
    ['E você pode fazer parte disso.', 'And you can be part of it.', 'Y tú puedes ser parte de esto.', 'Et vous pouvez en faire partie.'],
    ['O que a sua doação constrói', 'What your gift builds', 'Lo que construye tu donación', 'Ce que votre don construit'],
    ['Poços', 'Wells', 'Pozos', 'Puits'],
    ['Água limpa para comunidades inteiras. Isso significa saúde, dignidade e uma porta aberta para o Evangelho.', 'Clean water for entire communities. That means health, dignity and an open door for the Gospel.', 'Agua limpia para comunidades enteras. Eso significa salud, dignidad y una puerta abierta al Evangelio.', 'De l’eau potable pour des communautés entières. Cela signifie santé, dignité et une porte ouverte à l’Évangile.'],
    ['Templos', 'Churches', 'Templos', 'Temples'],
    ['Lugares de adoração, comunhão e discipulado, onde vidas são transformadas todos os dias.', 'Places of worship, fellowship and discipleship, where lives are changed every day.', 'Lugares de adoración, comunión y discipulado, donde vidas son transformadas cada día.', 'Des lieux de culte, de communion et de formation de disciples, où des vies sont transformées chaque jour.'],
    ['Escolas', 'Schools', 'Escuelas', 'Écoles'],
    ['Educação para crianças e jovens, que assim têm um futuro com fé e oportunidades.', 'Education for children and young people, so they have a future with faith and opportunity.', 'Educación para niños y jóvenes, que así tienen un futuro con fe y oportunidades.', 'L’éducation pour les enfants et les jeunes, qui ont ainsi un avenir fait de foi et d’opportunités.'],
    ['Em comunidades onde falta o básico, a água de um poço abre portas para o Evangelho e um templo se torna um lugar de esperança.', 'In communities that lack the basics, water from a well opens doors for the Gospel and a church becomes a place of hope.', 'En comunidades donde falta lo básico, el agua de un pozo abre puertas al Evangelio y un templo se convierte en un lugar de esperanza.', 'Dans des communautés où il manque l’essentiel, l’eau d’un puits ouvre des portes à l’Évangile et un temple devient un lieu d’espérance.'],
    ['Escolas e templos que formam uma nova geração com fé, conhecimento e propósito.', 'Schools and churches shaping a new generation with faith, knowledge and purpose.', 'Escuelas y templos que forman una nueva generación con fe, conocimiento y propósito.', 'Des écoles et des temples qui forment une nouvelle génération avec foi, savoir et sens.'],
    ['Também no Brasil', 'Also in Brazil', 'También en Brasil', 'Aussi au Brésil'],
    ['Distrito Federal', 'Federal District (Brazil)', 'Distrito Federal (Brasil)', 'District fédéral (Brésil)'],
    ['Queremos levar a Palavra a cada cidade do DF, alcançando famílias e comunidades que ainda não conhecem o amor de Cristo.', 'We want to take the Word to every city of the Federal District, reaching families and communities that do not yet know the love of Christ.', 'Queremos llevar la Palabra a cada ciudad del Distrito Federal, alcanzando familias y comunidades que aún no conocen el amor de Cristo.', 'Nous voulons porter la Parole dans chaque ville du District fédéral, en touchant des familles et des communautés qui ne connaissent pas encore l’amour du Christ.'],
    ['Por que doar todo mês?', 'Why give every month?', '¿Por qué donar cada mes?', 'Pourquoi donner chaque mois ?'],
    ['Uma obra missionária precisa de constância. Como', 'Mission work needs consistency. As a', 'Una obra misionera necesita constancia. Como', 'Une œuvre missionnaire a besoin de constance. En tant que'],
    ['mantenedor', 'monthly supporter', 'donante mensual', 'donateur mensuel'],
    [', você dá à missão segurança para planejar, construir e permanecer, sustentando os missionários, as obras em andamento e as comunidades já alcançadas.', ', you give the mission the security to plan, build and stay, supporting the missionaries, the work in progress and the communities already reached.', ', le das a la misión seguridad para planificar, construir y permanecer, sosteniendo a los misioneros, las obras en curso y las comunidades ya alcanzadas.', ', vous donnez à la mission la sécurité de planifier, de construire et de durer, en soutenant les missionnaires, les chantiers en cours et les communautés déjà atteintes.'],
    ['Atenção:', 'Please note:', 'Atención:', 'À noter :'],
    ['o período de doações do projeto é de', 'the project’s giving period is', 'el período de donaciones del proyecto es de', 'la période de dons du projet est de'],
    ['12 meses, de forma recorrente.', '12 months, recurring.', '12 meses, de forma recurrente.', '12 mois, de façon récurrente.'],
    ['Cada valor é uma semente. Escolha aquele que está no seu coração.', 'Every amount is a seed. Choose the one on your heart.', 'Cada monto es una semilla. Elige el que está en tu corazón.', 'Chaque montant est une semence. Choisissez celui qui est dans votre cœur.'],
    ['Cada real tem destino. Você acompanha de perto cada poço, templo e escola, com fotos, vídeos e notícias.', 'Every real has a destination. You follow every well, church and school closely, with photos, videos and news.', 'Cada real tiene destino. Acompañas de cerca cada pozo, templo y escuela, con fotos, videos y noticias.', 'Chaque real a sa destination. Vous suivez de près chaque puits, temple et école, avec photos, vidéos et nouvelles.'],
    ['A doação mensal é cobrada automaticamente?', 'Is the monthly gift charged automatically?', '¿La donación mensual se cobra automáticamente?', 'Le don mensuel est-il prélevé automatiquement ?'],
    ['Sim. O valor escolhido é cobrado todo mês, de forma recorrente, durante os 12 meses do projeto.', 'Yes. The amount you choose is charged every month, on a recurring basis, for the 12 months of the project.', 'Sí. El monto elegido se cobra cada mes, de forma recurrente, durante los 12 meses del proyecto.', 'Oui. Le montant choisi est prélevé chaque mois, de façon récurrente, pendant les 12 mois du projet.'],
    ['Posso doar sem ser mantenedor?', 'Can I give without becoming a monthly supporter?', '¿Puedo donar sin ser donante mensual?', 'Puis-je donner sans devenir donateur mensuel ?'],
    ['Sim. É só escolher Única no formulário de doação.', 'Yes. Just choose One-time in the donation form.', 'Sí. Solo elige Única en el formulario de donación.', 'Oui. Il suffit de choisir Ponctuel dans le formulaire de don.'],
    ['Como sei que minha doação chegou ao destino?', 'How do I know my gift reached its destination?', '¿Cómo sé que mi donación llegó a su destino?', 'Comment savoir que mon don est bien arrivé ?'],
    ['Publicamos fotos, vídeos e a prestação de contas de cada etapa no canal do WhatsApp e no Instagram do projeto.', 'We post photos, videos and financial reports for each stage on the project’s WhatsApp channel and Instagram.', 'Publicamos fotos, videos y la rendición de cuentas de cada etapa en el canal de WhatsApp y en el Instagram del proyecto.', 'Nous publions photos, vidéos et rapports financiers de chaque étape sur la chaîne WhatsApp et l’Instagram du projet.'],
    ['Quem está por trás do projeto?', 'Who is behind the project?', '¿Quién está detrás del proyecto?', 'Qui est derrière le projet ?'],
    ['O Juntos pelo Reino é um projeto missionário da Igreja Oceano da Graça, realizado com o Instituto Oceano da Graça.', 'Juntos pelo Reino is a mission project of Oceano da Graça Church, carried out with the Instituto Oceano da Graça.', 'Juntos pelo Reino es un proyecto misionero de la Iglesia Oceano da Graça, realizado con el Instituto Oceano da Graça.', 'Juntos pelo Reino est un projet missionnaire de l’église Oceano da Graça, mené avec l’Instituto Oceano da Graça.'],
    ['O Reino avança quando caminhamos juntos.', 'The Kingdom advances when we walk together.', 'El Reino avanza cuando caminamos juntos.', 'Le Royaume avance quand nous marchons ensemble.'],
    ['Talvez você não possa ir a Guiné-Bissau ou a Moçambique. Mas pode enviar, sustentar e fazer parte de cada vida alcançada.', 'You may not be able to go to Guinea-Bissau or Mozambique. But you can send, sustain and be part of every life reached.', 'Quizás no puedas ir a Guinea-Bisáu o a Mozambique. Pero puedes enviar, sostener y ser parte de cada vida alcanzada.', 'Vous ne pouvez peut-être pas aller en Guinée-Bissau ou au Mozambique. Mais vous pouvez envoyer, soutenir et faire partie de chaque vie atteinte.'],
    // globo
    ['Brasil e África', 'Brazil and Africa', 'Brasil y África', 'Brésil et Afrique'],
    ['Globo com o Brasil e a África, marcando Brasília, Guiné-Bissau e Nampula', 'Globe showing Brazil and Africa, marking Brasília, Guinea-Bissau and Nampula', 'Globo con Brasil y África, marcando Brasilia, Guinea-Bisáu y Nampula', 'Globe montrant le Brésil et l’Afrique, avec Brasília, la Guinée-Bissau et Nampula'],
    ['Brasília', 'Brasília', 'Brasilia', 'Brasília'],
    ['Ver nossos campus em Brasília', 'See our campuses in Brasília', 'Ver nuestros campus en Brasilia', 'Voir nos campus à Brasília'],
    ['Três frentes, uma missão', 'Three fronts, one mission', 'Tres frentes, una misión', 'Trois fronts, une mission'],
    ['Toque em Brasília, Guiné-Bissau ou Nampula para ver os detalhes.', 'Tap Brasília, Guinea-Bissau or Nampula to see the details.', 'Toca Brasilia, Guinea-Bisáu o Nampula para ver los detalles.', 'Touchez Brasília, Guinée-Bissau ou Nampula pour voir les détails.'],
    ['Nossa casa', 'Our home', 'Nuestra casa', 'Notre maison'],
    ['Brasília, Distrito Federal', 'Brasília, Federal District', 'Brasilia, Distrito Federal', 'Brasília, District fédéral'],
    ['Nossos campus', 'Our campuses', 'Nuestros campus', 'Nos campus'],
    ['Em breve:', 'Coming soon:', 'Próximamente:', 'Bientôt :'],
    ['Brazlândia, Noroeste e Santa Maria.', 'Brazlândia, Noroeste and Santa Maria.', 'Brazlândia, Noroeste y Santa Maria.', 'Brazlândia, Noroeste et Santa Maria.'],
    // seletor de idioma
    ['Escolher idioma', 'Choose language', 'Elegir idioma', 'Choisir la langue'],
    ['Fotos dos campos', 'Photos from the fields', 'Fotos de los campos', 'Photos des terrains'],
    ['Foto 1 de 6', 'Photo 1 of 6', 'Foto 1 de 6', 'Photo 1 sur 6'],
    ['Foto 2 de 6', 'Photo 2 of 6', 'Foto 2 de 6', 'Photo 2 sur 6'],
    ['Foto 3 de 6', 'Photo 3 of 6', 'Foto 3 de 6', 'Photo 3 sur 6'],
    ['Foto 4 de 6', 'Photo 4 of 6', 'Foto 4 de 6', 'Photo 4 sur 6'],
    ['Foto 5 de 6', 'Photo 5 of 6', 'Foto 5 de 6', 'Photo 5 sur 6'],
    ['Foto 6 de 6', 'Photo 6 of 6', 'Foto 6 de 6', 'Photo 6 sur 6'],
  ];
  // textos montados pelo script (doação, WhatsApp, título da aba)
  const D = {
    pt: { porMes: ' por mês', refeicoes: n => n + ' refeições', moeda: 'pt-BR',
          criancas: n => ' · alimenta ' + n + (n === 1 ? ' criança' : ' crianças') + ' o mês todo',
          resumo: (tipo, v) => 'Contribuição ' + (tipo === 'mensal' ? 'mensal' : 'única') + ' de ' + v,
          aviso: v => 'Na próxima tela, confirme o valor de ' + v + '. Este site não recebe dados de cartão nem documento.',
          zap: (tipo, v) => 'Olá! Quero ser mantenedor do Juntos pelo Reino com uma contribuição ' + (tipo === 'mensal' ? 'mensal' : 'única') + ' de ' + v + '. Como faço?',
          titulo: 'Juntos pelo Reino — Igreja Oceano da Graça',
          desc: 'Juntos pelo Reino: projeto missionário da Igreja Oceano da Graça em Guiné-Bissau e Nampula, Moçambique. Mais de 600 crianças alimentadas por semana.' },
    en: { porMes: ' per month', refeicoes: n => n + ' meals', moeda: 'en-US',
          criancas: n => ' · feeds ' + n + (n === 1 ? ' child' : ' children') + ' all month',
          resumo: (tipo, v) => (tipo === 'mensal' ? 'Monthly' : 'One-time') + ' gift of ' + v,
          aviso: v => 'On the next screen, enter ' + v + '. This site never receives card or ID details.',
          zap: (tipo, v) => 'Hi! I would like to support Juntos pelo Reino with a ' + (tipo === 'mensal' ? 'monthly' : 'one-time') + ' gift of ' + v + '. How do I do it?',
          titulo: 'Juntos pelo Reino — Oceano da Graça Church',
          desc: 'Juntos pelo Reino: a mission project of Oceano da Graça Church in Guinea-Bissau and Nampula, Mozambique. More than 600 children fed every week.' },
    es: { porMes: ' al mes', refeicoes: n => n + ' comidas', moeda: 'es-ES',
          criancas: n => ' · alimenta a ' + n + (n === 1 ? ' niño' : ' niños') + ' todo el mes',
          resumo: (tipo, v) => 'Contribución ' + (tipo === 'mensal' ? 'mensual' : 'única') + ' de ' + v,
          aviso: v => 'En la siguiente pantalla, confirma el monto de ' + v + '. Este sitio no recibe datos de tarjeta ni documento.',
          zap: (tipo, v) => '¡Hola! Quiero apoyar Juntos pelo Reino con una contribución ' + (tipo === 'mensal' ? 'mensual' : 'única') + ' de ' + v + '. ¿Cómo lo hago?',
          titulo: 'Juntos pelo Reino — Iglesia Oceano da Graça',
          desc: 'Juntos pelo Reino: proyecto misionero de la Iglesia Oceano da Graça en Guinea-Bisáu y Nampula, Mozambique. Más de 600 niños alimentados por semana.' },
    fr: { porMes: ' par mois', refeicoes: n => n + ' repas', moeda: 'fr-FR',
          criancas: n => ' · nourrit ' + n + (n === 1 ? ' enfant' : ' enfants') + ' tout le mois',
          resumo: (tipo, v) => 'Don ' + (tipo === 'mensal' ? 'mensuel' : 'ponctuel') + ' de ' + v,
          aviso: v => 'À l’écran suivant, indiquez le montant de ' + v + '. Ce site ne reçoit aucune donnée de carte ni de document.',
          zap: (tipo, v) => 'Bonjour ! Je souhaite soutenir Juntos pelo Reino avec un don ' + (tipo === 'mensal' ? 'mensuel' : 'ponctuel') + ' de ' + v + '. Comment faire ?',
          titulo: 'Juntos pelo Reino — Église Oceano da Graça',
          desc: 'Juntos pelo Reino : projet missionnaire de l’église Oceano da Graça en Guinée-Bissau et à Nampula, au Mozambique. Plus de 600 enfants nourris chaque semaine.' },
  };

  // qualquer texto (em qualquer idioma) → linha da tabela
  const linha = new Map();
  T.forEach(r => r.forEach(txt => { if (!linha.has(txt)) linha.set(txt, r); }));
  const ATRS = ['alt', 'aria-label', 'placeholder', 'title', 'data-titulo'];
  let atual = 'pt';

  function traduzir(txt, lang) {
    const r = linha.get(txt.trim());
    if (!r) return null;
    const novo = r[IDIOMAS.indexOf(lang)];
    return txt.replace(txt.trim(), novo);
  }
  function aplicar(lang) {
    atual = lang;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentElement && !['SCRIPT', 'STYLE'].includes(n.parentElement.tagName) && n.nodeValue.trim()) ? 1 : 2
    });
    let n; const nos = [];
    while ((n = w.nextNode())) nos.push(n);
    nos.forEach(no => { const t = traduzir(no.nodeValue, lang); if (t !== null && t !== no.nodeValue) no.nodeValue = t; });
    document.querySelectorAll(ATRS.map(a => '[' + a + ']').join(',')).forEach(el => ATRS.forEach(a => {
      const v = el.getAttribute(a); if (!v) return;
      const t = traduzir(v, lang); if (t !== null && t !== v) el.setAttribute(a, t);
    }));
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.title = D[lang].titulo;
    const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', D[lang].desc);
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-current', b.dataset.lang === lang ? 'true' : 'false'));
    const atualBtn = document.querySelector('.idioma-atual'); if (atualBtn) atualBtn.textContent = lang.toUpperCase();
    const bandeira = document.querySelector('.idioma-btn .bandeira'); const nova = document.querySelector('[data-lang="' + lang + '"] .bandeira');
    if (bandeira && nova) bandeira.innerHTML = nova.innerHTML;
    try { localStorage.setItem('jpr-idioma', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('idioma', { detail: lang }));
  }

  window.JPR_I18N = { aplicar, get atual() { return atual; }, t: k => D[atual][k], d: () => D[atual] };

  // idioma inicial: ?lang=en no endereço, escolha salva, ou idioma do navegador
  function inicial() {
    try { const q = new URLSearchParams(location.search).get('lang'); if (q && IDIOMAS.includes(q)) return q; } catch (e) {}
    try { const s = localStorage.getItem('jpr-idioma'); if (s && IDIOMAS.includes(s)) return s; } catch (e) {}
    const nav = (navigator.language || 'pt').slice(0, 2).toLowerCase();
    return IDIOMAS.includes(nav) ? nav : 'pt';
  }

  // seletor no cabeçalho
  function seletor() {
    const caixa = document.querySelector('.idioma');
    if (!caixa) return;
    const btn = caixa.querySelector('.idioma-btn');
    const lista = caixa.querySelector('.idioma-lista');
    const abrir = v => { caixa.classList.toggle('aberto', v); btn.setAttribute('aria-expanded', v ? 'true' : 'false'); };
    btn.addEventListener('click', e => { e.stopPropagation(); abrir(!caixa.classList.contains('aberto')); });
    lista.querySelectorAll('[data-lang]').forEach(op => op.addEventListener('click', () => { aplicar(op.dataset.lang); abrir(false); btn.focus(); }));
    document.addEventListener('click', e => { if (!caixa.contains(e.target)) abrir(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
  }

  function iniciar() { seletor(); const l = inicial(); if (l !== 'pt') aplicar(l); else { document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-current', b.dataset.lang === 'pt' ? 'true' : 'false')); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
