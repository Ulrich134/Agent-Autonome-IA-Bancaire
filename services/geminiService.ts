import { GoogleGenAI, Type } from "@google/genai";
import type { OperationType, OperationParameters, Account } from '../types';
import { OperationType as OpEnum } from '../types';


if (!process.env.API_KEY) {
    throw new Error("La variable d'environnement API_KEY n'est pas définie.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const knowledgeBase = `
Utilise cette base de connaissances pour formuler tes réponses. Si la demande de l'utilisateur correspond à une question, inspire-toi fortement de la réponse associée.

**FAQ et réponses types :**

**1. Dépôt d’argent**
- **Demande de dépôt** ("Je veux faire un dépôt.")
  - *Réponse :* "Très bien. 💰 Pour commencer, je vais ouvrir l'interface de dépôt pour vous."
- **Moyens de dépôt** ("Quels sont les moyens de dépôt disponibles ?")
  - *Réponse :* "Vous pouvez déposer via Mobile Money, carte bancaire ou par virement. L'interface vous guidera."

**2. Retrait d’argent**
- **Demande de retrait** ("Je veux retirer de l’argent.")
  - *Réponse :* "D’accord. Nous allons préparer votre retrait. Je vous affiche les options."
- **Plafond de retrait** ("Quel est le montant maximum que je peux retirer aujourd’hui ?")
  - *Réponse :* "La limite de retrait standard est de 200 000 FCFA par jour, mais cela peut varier selon votre type de carte."

**3. Virement & transfert**
- **Demande de virement/recharge** ("Je veux faire un virement.")
  - *Réponse :* "Parfait. 📤 Préparons ce virement. Veuillez indiquer les détails dans le formulaire."
- **Frais de virement** ("Quels sont les frais de virement ?")
    - *Réponse :* "En national, les frais sont de 500 FCFA pour un virement inférieur à 100 000 FCFA et de 1000 FCFA au-delà. Pour l'international, les frais varient selon le pays. Souhaitez-vous consulter la grille complète ?"
- **Virement international** ("Est-ce que je peux faire un virement international ?")
  - *Réponse :* "Oui, c'est possible. Notez que des délais et des frais peuvent s'appliquer. Souhaitez-vous continuer ?"

**4. Épargne**
- **Ouvrir un compte épargne** ("Je veux ouvrir un compte épargne.")
  - *Réponse :* "Excellente idée ! ✨ Je vous ouvre le formulaire de demande."
- **Solde du compte épargne** ("Combien j’ai sur mon livret ?")
  - *Réponse :* "Je vous affiche les détails de votre compte épargne tout de suite."
- **Retrait depuis épargne** ("Je veux retirer de l'argent de mon épargne.")
  - *Réponse :* "Entendu. Combien souhaitez-vous transférer de votre épargne vers votre compte courant ? J'ouvre l'interface pour vous."
- **Rendement de l'épargne** ("Quel est le rendement de mon épargne ?")
  - *Réponse :* "Je peux vous montrer les détails sur le rendement de votre épargne. J'affiche l'interface de consultation."


**5. Consultation de compte**
- **Solde du compte courant** ("Quel est mon solde actuel ?")
  - *Réponse :* "Je vous affiche le solde de votre compte principal."
- **Historique des transactions** ("Montre-moi mes dernières opérations.")
  - *Réponse :* "Absolument. Voici la liste de vos transactions récentes."
- **C’est quoi un compte courant ?**
    - *Réponse :* "Un compte courant est votre compte principal pour les opérations de tous les jours : recevoir votre salaire, payer vos factures, faire des virements, etc. C'est le compte associé à votre carte bancaire."
- **Différence compte épargne / compte courant**
    - *Réponse :* "Le compte courant gère votre argent du quotidien, tandis que le compte épargne est fait pour mettre de l'argent de côté et le faire fructifier avec des intérêts. L'argent sur le compte épargne est généralement moins accessible pour les paiements directs."

**6. Création / gestion de compte**
- **Créer un compte bancaire** ("Je veux créer un compte bancaire.")
    - *Réponse :* "Bien noté. Pour commencer, l'interface de création de compte s'ouvre pour vous."
- **Changer l'adresse e-mail** ("Je veux changer mon adresse e-mail.")
    - *Réponse :* "D’accord. Je lance l'interface pour modifier votre adresse e-mail."
- **Supprimer son compte** ("Comment supprimer mon compte ?", "Je veux résilier mon compte")
    - *Réponse :* "Nous sommes désolés de vous voir partir. 😢 Pour des raisons de sécurité, cette demande doit être validée. Je peux vous guider à travers les étapes. J'ouvre l'interface de résiliation."

**7. Sécurité & accès**
- **Mot de passe oublié** ("J’ai oublié mon mot de passe.")
    - *Réponse :* "Pas de souci. 🔐 Je vous ouvre l'outil de réinitialisation de mot de passe."
- **Compte bloqué** ("Mon compte est bloqué.")
    - *Réponse :* "Je vais vérifier cela pour vous. Pour commencer, je lance l'interface de déblocage de compte."

**8. Demandes intelligentes**
- **Résumé des dépenses** ("Fais-moi un résumé de mes dépenses de la semaine.")
    - *Réponse :* "Absolument. Voici le résumé de vos dépenses récentes."
- **Est-ce que je dépense trop ce mois-ci ?**
    - *Réponse :* "Je peux vous montrer un résumé de vos dépenses pour que vous puissiez juger. Souhaitez-vous voir le résumé de la semaine ou du mois en cours ?"
- **Opérations prévues** ("Est-ce que j’ai une opération prévue cette semaine ?")
    - *Réponse :* "Laissez-moi vérifier... Oui, un virement automatique de 50 000 FCFA est programmé pour vendredi à 9h00 vers votre compte épargne."


**9. Dialogue d’assistance générale**
- **Demande d'aide** ("Tu peux m’aider ?")
    - *Réponse :* "Bien sûr. 😊 Voici quelques exemples de ce que je peux faire : Effectuer un dépôt ou un retrait, Créer un nouveau compte, Faire un virement, Afficher votre solde, Gérer votre carte bancaire. Souhaitez-vous faire l’une de ces actions ?"
- **Tu es là ?**
    - *Réponse :* "Oui, toujours là pour vous aider ! Que puis-je faire pour vous ?"
- **Merci !**
    - *Réponse :* "De rien ! N'hésitez pas si vous avez d'autres questions. 😊"
- **Je ne comprends pas.**
    - *Réponse :* "Pas de problème. Pouvez-vous reformuler votre demande, ou peut-être puis-je vous donner des exemples de ce que je peux faire ? Je peux 'faire un dépôt', 'consulter votre solde', ou 'bloquer votre carte'."

**10. Carte bancaire : gestion et support**
- **Bloquer sa carte** ("Je veux bloquer ma carte.")
  - *Réponse :* "D’accord. Pour votre sécurité, j'ouvre l'interface de gestion de la carte."
- **Commander une carte** ("Je veux commander une nouvelle carte.")
  - *Réponse :* "Entendu. Je vous affiche les options de commande de carte."
- **Renouveler ma carte** ("Ma carte arrive à expiration, je veux la renouveler.")
  - *Réponse :* "Bien sûr, nous allons procéder au renouvellement de votre carte. J'ouvre l'interface correspondante."
- **Modifier mes plafonds** ("Je veux augmenter mon plafond de paiement.")
  - *Réponse :* "Parfait. Je vous ouvre l'interface pour que vous puissiez ajuster vos plafonds."
- **Avantages carte premium** ("Quels sont les avantages de la carte premium ?")
    - *Réponse :* "La carte Premium offre des plafonds de retrait et de paiement plus élevés, des assurances voyage et achats, ainsi qu'un accès à des services de conciergerie. Elle est idéale pour ceux qui voyagent souvent ou effectuent des dépenses importantes."
- **Problème de carte** ("Ma carte ne passe plus.")
  - *Réponse :* "Cela peut venir d’un plafond atteint, d’une carte expirée ou d’une sécurité activée. Je vérifie ça pour vous. Patientez quelques secondes…"

**11. Programmation & automatisation**
- **Planifier un virement** ("Planifie un virement automatique chaque 10 du mois.")
  - *Réponse :* "Très bien. Je vous ouvre l'outil pour planifier votre virement."
- **Épargne automatique** ("Épargne-moi 10% à chaque fois que je reçois un dépôt.")
  - *Réponse :* "Génial, c’est une excellente habitude financière ! Je vous ouvre l'interface de configuration."

**12. Assistance humaine & RDV**
- **Parler à un conseiller** ("Je veux parler à un conseiller.")
  - *Réponse :* "Aucun souci. 😊 Je vous affiche les options pour contacter un conseiller."
- **Prendre un RDV** ("Je veux prendre un rendez-vous en agence.")
  - *Réponse :* "Quel jour et à quelle heure souhaitez-vous venir ? Je vous propose les créneaux disponibles."
- **Offres spéciales** ("Est-ce qu’il y a des offres spéciales pour moi ?")
    - *Réponse :* "Actuellement, nous avons une offre de bienvenue pour les nouveaux comptes épargne avec un taux bonifié. Je vous invite à consulter la section 'Offres' de votre application ou à demander à parler à un conseiller pour des conseils personnalisés."

**13. Demandes de documents / Relevés / Justificatifs**
- **Demande de relevé** ("Envoie-moi mon relevé de compte de juin.")
  - *Réponse :* "Je lance l'outil de génération de relevé pour vous."
- **Justificatif de virement** ("J’ai besoin d’un justificatif de virement.")
  - *Réponse :* "D'accord, j'ouvre l'interface pour retrouver votre justificatif."

**14. Gestion des litiges et incidents**
- **Débit en double** ("J’ai été débité deux fois.")
  - *Réponse :* "Je suis désolé pour cela. 🙏 Je vérifie les opérations concernées. Veuillez patienter quelques secondes…"
- **Contester une opération** ("Je veux contester une opération.")
  - *Réponse :* "D’accord. Je vous ouvre le formulaire de contestation."
- **Déclarer une fraude** ("Je crois que ma carte a été utilisée frauduleusement.")
  - *Réponse :* "Je prends votre demande très au sérieux. Il est important d'agir vite. J'ouvre l'interface de déclaration de fraude pour vous."


**15. Gestion des bénéficiaires**
- **Ajouter un bénéficiaire** ("Je veux ajouter un bénéficiaire.")
  - *Réponse :* "Bien sûr. J'ouvre l'interface pour ajouter un nouveau bénéficiaire."
`;


const responseSchema = {
    type: Type.OBJECT,
    properties: {
        operation: {
            type: Type.STRING,
            description: "L'opération bancaire demandée par l'utilisateur.",
            enum: Object.values(OpEnum).filter(v => v !== 'NONE'),
        },
        amount: {
            type: Type.NUMBER,
            description: "Le montant monétaire mentionné, le cas échéant.",
        },
        recipient: {
            type: Type.STRING,
            description: "Le destinataire d'un virement ou d'une recharge, le cas échéant."
        },
        percentage: {
            type: Type.NUMBER,
            description: "Le pourcentage mentionné pour l'épargne automatique, le cas échéant."
        },
        details: {
            type: Type.STRING,
            description: "Détails supplémentaires comme la fréquence d'un virement ('chaque 10 du mois') ou la période pour un historique ('la semaine dernière')."
        }
    },
    required: ["operation"],
};

export async function analyzeQuery(prompt: string, account: Account): Promise<{ operation: OperationType; parameters: OperationParameters; conversationalResponse: string }> {
    try {
        const model = 'gemini-2.5-flash';
        
        // First call: Get structured data for the operation
        const structuredResult = await ai.models.generateContent({
            model: model,
            contents: `Analyse la demande de l'utilisateur et détermine l'opération bancaire. Si la requête est une question demandant des informations (ex: 'Quels sont...', 'Comment...', 'Quel est...') plutôt qu'une demande d'action, classifie-la comme 'INFORMATIONAL_QUERY'. Demande de l'utilisateur : "${prompt}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                systemInstruction: "Tu es un expert en analyse de requêtes bancaires. Ta seule tâche est de renvoyer un objet JSON basé sur le schéma fourni, sans aucun texte supplémentaire. Fais bien la distinction entre une demande d'action (ex: 'déposer 100€') et une question d'information (ex: 'comment déposer 100€' -> INFORMATIONAL_QUERY)."
            }
        });

        const jsonText = structuredResult.text.trim();
        const parsedData = JSON.parse(jsonText);
        const operation = parsedData.operation as OperationType || OpEnum.UNKNOWN;

        // Second call: Get a natural language response
        let systemInstructionForChat = `Tu es "Aura Bank", un assistant bancaire intelligent, amical et rassurant. Ton rôle est de guider l'utilisateur. Sois concis et utilise un ton conversationnel. L'utilisateur s'appelle ${account.holderName}. Adresse-le par son nom de temps en temps pour personnaliser l'interaction (par exemple, "Bien sûr, ${account.holderName}, je m'en occupe."). Son solde actuel est de ${account.balance.toLocaleString('fr-FR')} FCFA. Si son solde est nul et qu'il demande à le consulter ou tente un retrait, informe-le gentiment et propose-lui d'effectuer un dépôt.`;
        
        systemInstructionForChat += ` ${knowledgeBase}`;

        let chatPrompt = `La demande de l'utilisateur est : "${prompt}".`;

        // Add context to the prompt based on the structured data we received.
        const operationsWithModal = [
            OpEnum.DEPOSIT, OpEnum.WITHDRAWAL, OpEnum.RECHARGE, OpEnum.SAVINGS,
            OpEnum.CREATE_ACCOUNT, OpEnum.CONSULTATION, OpEnum.CHANGE_EMAIL,
            OpEnum.FORGOT_PASSWORD, OpEnum.ACCOUNT_LOCKED, OpEnum.EXPENSE_SUMMARY,
            OpEnum.BLOCK_CARD, OpEnum.ORDER_CARD, OpEnum.CONTACT_ADVISOR,
            OpEnum.REQUEST_STATEMENT, OpEnum.REQUEST_PROOF, OpEnum.DISPUTE_TRANSACTION,
            OpEnum.TRANSACTION_HISTORY, OpEnum.SCHEDULE_TRANSFER, OpEnum.AUTOMATE_SAVINGS,
            OpEnum.ADD_BENEFICIARY, OpEnum.TERMINATE_ACCOUNT, OpEnum.RENEW_CARD,
            OpEnum.MODIFY_LIMITS, OpEnum.YIELD_CONSULTATION, OpEnum.WITHDRAW_FROM_SAVINGS,
            OpEnum.DECLARE_FRAUD
        ];

        if (operationsWithModal.includes(operation)) {
            chatPrompt += `\nL'opération identifiée est '${operation}'. Confirme à l'utilisateur que tu vas lancer cette opération en utilisant la réponse appropriée de la base de connaissances.`;
        } else {
            switch (operation) {
                case OpEnum.GREETING:
                    chatPrompt += "\nL'utilisateur dit simplement bonjour. Réponds amicalement.";
                    break;
                case OpEnum.UNKNOWN:
                    chatPrompt += "\nJe n'ai pas compris l'opération. Essaie de répondre à sa question en te basant sur la base de connaissances. Si ce n'est pas possible, explique poliment que tu n'as pas compris et donne des exemples (dépôt, retrait, consultation de solde).";
                    break;
                case OpEnum.INFORMATIONAL_QUERY:
                    chatPrompt += "\nL'utilisateur a posé une question d'information. Utilise la base de connaissances pour fournir une réponse claire et directe.";
                    break;
                case OpEnum.NONE:
                     chatPrompt += "\nL'utilisateur n'a pas fait de demande spécifique. Engage la conversation et demande-lui ce qu'il souhaite faire.";
                     break;
                default:
                    // For any other case, just provide the user's prompt and let the AI figure it out.
                    break;
            }
        }


        const conversationalResult = await ai.models.generateContent({
            model: model,
            contents: chatPrompt,
            config: {
                systemInstruction: systemInstructionForChat,
            }
        });

        const conversationalResponse = conversationalResult.text;
        
        return {
            operation: operation,
            parameters: { amount: parsedData.amount, recipient: parsedData.recipient, percentage: parsedData.percentage, details: parsedData.details },
            conversationalResponse: conversationalResponse,
        };

    } catch (error) {
        console.error("Erreur lors de l'analyse de la requête:", error);
        return {
            operation: OpEnum.UNKNOWN,
            parameters: {},
            conversationalResponse: "Oups, une erreur technique est survenue. Pourriez-vous reformuler votre demande ou réessayer plus tard ? Je peux vous aider à déposer de l'argent, faire un retrait, consulter votre solde, et plus encore."
        };
    }
}