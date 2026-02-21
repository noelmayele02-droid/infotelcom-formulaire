apiVersion: v1
kind: Service
metadata:
  name: infotelcom-formulaire
spec:
  runtime: node
  env:
    - name: RESEND_API_KEY
      value: ${RESEND_API_KEY}
#!/bin/bash
# Script de déploiement automatique sur GitHub
# Assurez-vous d'avoir configuré votre clé SSH GitHub avant d'exécuter

git status
echo "Vérifiez les changements ci-dessus."
echo "Pour pousser vers GitHub, exécutez :"
echo "  git add ."
echo "  git commit -m 'Ajout du formulaire avec intégration email'"
echo "  git push origin main"
