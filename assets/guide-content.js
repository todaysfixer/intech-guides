/* Content checked against the linked Meta and Wildix documentation. */
window.INTECH_GUIDE_DATA = Object.freeze({
  version: '6.1',
  reviewed: '7th December 2026',
  managerUrl: 'https://business.facebook.com/wa/manage/home/',
  templatesUrl: 'https://business.facebook.com/latest/whatsapp_manager/message_templates',
  sample: 'Hello from [your business]. Would you like to hear more about our services? Reply to speak with our team. Reply STOP if you no longer wish to receive marketing messages.',
  sources: [
    {
      label: 'YakChat: WhatsApp Manager video demonstration',
      url: 'https://support.yakchat.com/portal/en/kb/articles/how-to-create-a-whatsapp-template-message'
    },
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
      id: 'login',
      short: 'Open and sign in',
      title: 'Open WhatsApp Manager',
      lead: 'Use the button to open WhatsApp Manager in a new tab.',
      actions: [
        'If Meta asks you to sign in, use the account you already use for your business.',
        'Complete any security check on the Meta website.',
        'Return to this guide once you are signed in.'
      ],
      expect: 'You should see WhatsApp Manager or a choice of business accounts.',
      help: [
        'Already signed in? You may go straight to WhatsApp Manager.',
        'If you cannot sign in, use the password recovery option on Meta.',
        'Keep your password and security codes on the official Meta website. This guide never asks for them.'
      ],
      complete: 'I am signed in to Meta.',
      tip: 'Keep both tabs open: WhatsApp Manager to do the task, and this guide to see the next step.'
    },
    {
      id: 'account',
      short: 'Choose your account',
      title: 'Choose your WhatsApp account',
      lead: 'Check that the account name belongs to your business.',
      actions: [
        'Look for the account selector near the top of the page.',
        'If needed, open it and choose the existing WhatsApp account connected to Wildix.'
      ],
      expect: 'Your business account should be selected before you create a template.',
      help: [
        'If your business is missing, check that you used the correct Meta login.',
        'Ask the person who manages your Meta business account to check your access.',
        'Use the existing connected account. There is no need to create another account or change your number.'
      ],
      complete: 'I have selected the correct WhatsApp account.',
      image: 'list',
      caption: 'Public example of WhatsApp Manager. Look for your own account name; the example business is not yours.'
    },
    {
      id: 'templates',
      short: 'Find your templates',
      title: 'Open your message templates',
      lead: 'Use the templates shortcut, or find Message templates in the menu.',
      actions: [
        'If the menu has a Message templates section, open it.',
        'Choose Manage templates if that option appears.'
      ],
      expect: 'You should see a list of templates, or an empty list if this is your first one.',
      help: [
        'Some layouts place Message templates under Account tools.',
        'If the shortcut selects the wrong account, use the account selector again.',
        'The words on Meta may move or change slightly. Look for Message templates or Manage templates.'
      ],
      complete: 'I can see the templates page.',
      image: 'list',
      caption: 'Public reference screenshot of the templates page. Your list and menu layout may differ.'
    },
    {
      id: 'create',
      short: 'Create a template',
      title: 'Click Create template',
      lead: 'Look near the top right of the templates page.',
      actions: [
        'Click Create template or Create message template.',
        'If Meta offers a choice, choose a new or blank template.'
      ],
      expect: 'The template creator should open and ask what type of message you want to create.',
      help: [
        'If you are in Template library, return to Manage templates.',
        'If Create template is missing or unavailable, ask your business administrator to check your permissions.'
      ],
      complete: 'I have opened the template creator.',
      image: 'list',
      caption: 'Find the Create template button on the real Meta page. This screenshot is a public example.'
    },
    {
      id: 'category',
      short: 'Choose the category',
      title: 'Choose the right category',
      lead: 'For the business introduction example in this guide, choose Marketing.',
      actions: [
        'Choose the category that matches the message you actually want to send.',
        'For our Marketing example, choose Custom or Default if Meta asks for a template type.',
        'Click Next or Continue when shown.'
      ],
      expect: 'You should be able to enter your template name, language and message.',
      help: [
        'Marketing covers introductions, offers and other promotional messages.',
        'Utility covers specific service updates, such as appointment reminders. Ask Intech to confirm support for your setup before submitting one.',
        'Authentication is for verification codes. Meta may change a category or reject a template if the wording does not match.'
      ],
      complete: 'I have selected the right category for my message.',
      tip: 'Wildix documents support for Marketing templates. For appointment reminders or other service updates, check the category and compatibility with Intech first.',
      image: 'category',
      caption: 'Public reference screenshot of the category choices. Use the category that fits your own message.'
    },
    {
      id: 'name',
      short: 'Name and language',
      title: 'Name your template',
      lead: 'Give the template a short name so you can find it again.',
      actions: [
        'For this example, enter business_introduction.',
        'Use lowercase letters, numbers and underscores. Use an underscore instead of a space.',
        'Choose English (UK), or the language you will write your message in.'
      ],
      expect: 'The name and language should appear without a warning.',
      help: [
        'If the name is rejected, check for spaces or capital letters.',
        'If that name and language are already in use, choose another name.',
        'Choosing a language does not translate your message. Write the message in the language you select.'
      ],
      complete: 'I have entered the template name and language in Meta.',
      image: 'name',
      caption: 'Look for Template name and language. The screenshot uses another example name.'
    },
    {
      id: 'message',
      short: 'Write the message',
      title: 'Write your message',
      lead: 'Find the Body box. This is the message your customer will read.',
      actions: [
        'Write your message, or adapt the example below and copy it into Meta.',
        'Replace the example business name with your own.',
        'For your first template, leave optional headers, footers, buttons and variables blank.'
      ],
      expect: 'Your wording should appear in the message preview in Meta.',
      help: [
        'The Body can contain up to 1,024 characters. A short, clear message is easier to read.',
        'If you add variables, Meta will ask for example values. Use fictional examples, not customer details.',
        'The example is a Marketing message. Only send it to people who have agreed to receive those messages, and honour requests to stop.'
      ],
      complete: 'I have entered my message in Meta and checked the preview.',
      tip: 'The practice editor helps you prepare your wording. You still need to paste the finished message into Meta.',
      image: 'editor',
      caption: 'Public example of the message editor. The Body field and preview are the parts you need for a simple text template.'
    },
    {
      id: 'submit',
      short: 'Submit for review',
      title: 'Send it to Meta for review',
      lead: 'Read the preview once more, then submit your template on the Meta website.',
      actions: [
        'Check the business name, wording, language and category.',
        'Complete any required sample fields or fix any warnings.',
        'Click Submit or Submit for review. Confirm if Meta asks.'
      ],
      expect: 'Meta should confirm the submission or show the template as in review.',
      help: [
        'If Submit is unavailable, look for a missing required field or a warning.',
        'If you used variables or media, Meta may ask for samples before you can submit.',
        'Submitting a template requests approval. It does not send a message to a customer.'
      ],
      complete: 'I have submitted my template on Meta.',
      image: 'editor',
      caption: 'Look for Submit or Submit for review in the real editor. The public example may use a slightly different layout.'
    },
    {
      id: 'status',
      short: 'Check the status',
      title: 'Check the approval status',
      lead: 'Return to your templates and find the name you created.',
      actions: [
        'Look at the status beside your template.',
        'Choose the matching status below to see what to do next.'
      ],
      expect: 'The status should tell you whether Meta is still reviewing the template, has approved it, or needs changes.',
      help: [
        'Meta says a review can take up to 24 hours. You can leave this guide and return later.',
        'Active - Quality pending means the template is approved. It is different from In review.',
        'For Rejected, Paused or Disabled, open the template to read the reason and contact Intech if you need help.'
      ],
      complete: 'I have checked my template status in Meta.',
      tip: 'Once your template is active or approved, Intech can confirm it is available in Wildix and show you how to send it.',
      image: 'list',
      caption: 'Find your template and read its status. The statuses in this reference screenshot belong to example templates.'
    }
  ]
});
