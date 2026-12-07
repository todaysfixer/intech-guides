/* Content checked against the linked Meta and Wildix documentation. */
window.INTECH_GUIDE_DATA = Object.freeze({
  version: '8.0',
  reviewed: '7th December 2026',
  managerUrl: 'https://business.facebook.com/wa/manage/home/',
  templatesUrl: 'https://business.facebook.com/latest/whatsapp_manager/message_templates',
  sample: 'Hello from [your business]. Would you like to hear more about our services? Reply to speak with our team. Reply STOP if you no longer wish to receive marketing messages.',
  sources: [
    {
      label: 'Meta: template fundamentals',
      url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview'
    },
    {
      label: 'Meta: template components',
      url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/components'
    },
    {
      label: 'Meta: template review and approval',
      url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review'
    },
    {
      label: 'Meta: choosing the right category',
      url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization'
    },
    {
      label: 'Wildix: WhatsApp integration with x-bees',
      url: 'https://wildix.atlassian.net/wiki/spaces/DOC/pages/647299088/WhatsApp%2BIntegration%2Bwith%2Bx-bees'
    },
    {
      label: 'Serviceform: public WhatsApp Manager screenshots',
      url: 'https://www.serviceform.com/help/article/whatsapp-templates/'
    },
    {
      label: 'DoubleTick: public template editor screenshots',
      url: 'https://learn.doubletick.io/whatsapp-calls/incoming-whatsapp-calling-api-your-complete-guide/how-to-add-a-call-on-whatsapp-cta-button-in-your-message-templates'
    }
  ],
  steps: [
    {
      "id": "login",
      "short": "Sign in",
      "title": "Sign in to WhatsApp Manager",
      "lead": "Open WhatsApp Manager and sign in with the account you use to manage your business.",
      "where": "Meta",
      "help": [
        "Already signed in? Continue when you can see WhatsApp Manager or a choice of business accounts.",
        "If you cannot sign in, use Meta's password recovery option.",
        "Complete security checks on the official Meta website, and keep your password and security codes there.",
        "Keep Meta and this guide open so you can move between them."
      ],
      "nextLabel": "I am signed in"
    },
    {
      "id": "account",
      "short": "Choose your account",
      "title": "Choose your business account",
      "lead": "Choose your existing WhatsApp account from the menu at the top right.",
      "where": "Meta",
      "help": [
        "If your business is missing, check that you used the correct Meta login.",
        "Ask the person who manages your Meta business account to check your access.",
        "Use the existing WhatsApp account connected to Wildix. There is no need to create another account or change your number."
      ],
      "nextLabel": "My business is selected"
    },
    {
      "id": "templates",
      "short": "Open templates",
      "title": "Open your templates",
      "lead": "Open Message templates, then choose Manage templates if it appears.",
      "where": "Meta",
      "help": [
        "Some layouts place Message templates under Account tools.",
        "If you cannot find the menu, use the direct templates shortcut in this Help panel.",
        "If the shortcut opens a different business, choose your business again at the top right.",
        "An empty list is normal if you have not created any templates yet."
      ],
      "nextLabel": "I can see the templates"
    },
    {
      "id": "create",
      "short": "Start a template",
      "title": "Start a new template",
      "lead": "Select Create template near the top right.",
      "where": "Meta",
      "help": [
        "The button may say Create message template. Choose a new or blank template if Meta asks.",
        "If you are in Template library, return to Manage templates.",
        "If the button is missing or unavailable, ask the person who manages your Meta account to check your access."
      ],
      "nextLabel": "The new template is open"
    },
    {
      "id": "category",
      "short": "Choose Marketing",
      "title": "Choose Marketing",
      "lead": "Choose Marketing, select Custom or Default if shown, then select Next on Meta.",
      "where": "Meta",
      "help": [
        "Marketing is the category for the business introduction in this guide.",
        "Custom may be called Default, and Next may be called Continue.",
        "Wildix documents support for Marketing templates. Ask Intech to confirm the category and support for reminders or other service messages.",
        "Authentication is for verification codes. Meta may change a category or reject a template if the wording does not match."
      ],
      "nextLabel": "Marketing is selected"
    },
    {
      "id": "name",
      "short": "Template name",
      "title": "Name your template",
      "lead": "Copy the name below into Template name on Meta.",
      "where": "Meta",
      "help": [
        "Use lowercase letters, numbers and underscores, without spaces.",
        "If the name and language are already used, choose another name or add _2 to the end.",
        "The name shown here is saved in this guide. Enter the same name on Meta."
      ],
      "nextLabel": "I have entered the name"
    },
    {
      "id": "language",
      "short": "Language",
      "title": "Choose the language",
      "lead": "Choose the language shown below in Meta's Language field.",
      "where": "Meta",
      "help": [
        "English (UK) is the default for this example. If you already chose another language, keep that choice when it matches your message.",
        "Choose English if English (UK) is not listed.",
        "Choosing a language does not translate the message. Write the message in the language you select."
      ],
      "nextLabel": "I have chosen the language"
    },
    {
      "id": "business",
      "short": "Business name",
      "title": "Add your business name",
      "lead": "Enter the business name you want customers to see.",
      "where": "This guide",
      "help": [
        "The example uses this name in place of [your business].",
        "If you have changed the wording, check the business name in the message before copying.",
        "Your practice draft is saved in this browser. Keep customer and patient information out of it."
      ],
      "nextLabel": "My business name is correct"
    },
    {
      "id": "message",
      "short": "Copy your message",
      "title": "Check your message",
      "lead": "Make any changes, then select Copy & next.",
      "where": "This guide",
      "help": [
        "The Body can contain up to 1,024 characters. A short message is easier to read.",
        "This first template uses plain text. Wildix advises that emojis sent to WhatsApp are not supported.",
        "No variables are needed for this example. If you add them, Meta asks for sample values; use fictional details.",
        "This is a Marketing message. Send it only to people who agreed to receive these messages, and honour requests to stop.",
        "The guide does not process STOP replies. Your team must act on them."
      ],
      "nextLabel": "I have copied the message"
    },
    {
      "id": "paste",
      "short": "Paste into Meta",
      "title": "Paste the message into Meta",
      "lead": "Click Body on Meta, then paste your copied message.",
      "where": "Meta",
      "help": [
        "Click in Body and press Ctrl+V on Windows or Command+V on Mac. On a phone, touch and hold, then choose Paste.",
        "Leave optional headers, footers and buttons blank for this first template.",
        "Check the preview on Meta to make sure the wording and business name are correct."
      ],
      "nextLabel": "I have pasted my message"
    },
    {
      "id": "submit",
      "short": "Submit for review",
      "title": "Submit your template",
      "lead": "Check your business name, message, language and category, then select Submit for review.",
      "where": "Meta",
      "help": [
        "The button may say Submit. Confirm if Meta asks.",
        "If the button is unavailable, look for a missing required field or a warning.",
        "If you added variables or media, Meta may ask for samples before you can submit.",
        "Submitting requests approval from Meta. It does not send a message to a customer."
      ],
      "nextLabel": "I have submitted the template"
    },
    {
      "id": "status",
      "short": "Check the status",
      "title": "Check your status",
      "lead": "Find your template and choose the status you see on Meta.",
      "where": "Meta",
      "help": [
        "Meta says a review can take up to 24 hours. You can return to this guide later.",
        "Active - Quality pending means the template is approved. It is different from In review.",
        "For Rejected, Paused or Disabled, open the template to read the reason and contact Intech if you need help.",
        "Once the template is active or approved, Intech can confirm it is available in Wildix and show you how to send it.",
        "Choose the status you see on Meta. Completing this guide does not confirm approval.",
        "If you have not submitted your template, select Back to return to the submission step."
      ],
      "nextLabel": "I have checked the status"
    }
  ]
});
