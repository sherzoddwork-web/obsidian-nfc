Obsidian NFC feedback site

1. Create a bot in Telegram: write @BotFather, send /newbot, copy the token.
2. Add the bot to the club's admin group, then get the chat id (for example, send a message in the group and open https://api.telegram.org/bot<TOKEN>/getUpdates).
3. In Netlify: Site settings > Environment variables, add
   TELEGRAM_BOT_TOKEN = the token
   TELEGRAM_CHAT_ID = the chat id (usually starts with -100)
4. Deploy this folder. Netlify Functions run only on a Netlify deploy (Git or Netlify CLI). A plain drag-and-drop upload may not run the function.
5. Put the site address in the NFC card as https://YOUR-SITE/?src=nfc

Without step 3 the button still works: it opens Telegram with the answers ready to send to the club.
