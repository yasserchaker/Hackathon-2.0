import torch
from torchvision import transforms, models
from PIL import Image

# =======================
# 1. Charger le modèle
# =======================
model = models.resnet18(pretrained=True)
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Charger classes
classes = torch.load("classes.pth")
num_classes = len(classes)
model.fc = torch.nn.Linear(model.fc.in_features, num_classes)

model.load_state_dict(torch.load("resnet18_agri.pth", map_location=device))
model = model.to(device)
model.eval()

# =======================
# 2. Transformations image
# =======================
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

# =======================
# 3. Prédiction
# =======================
def predict_image(image_path):
    image = Image.open(image_path).convert("RGB")
    image = transform(image).unsqueeze(0).to(device)
    with torch.no_grad():
        output = model(image)
        _, predicted = torch.max(output, 1)
    return classes[predicted.item()]

# Exemple
image_path = "../PlantVillage/test/Tomato_healthy/d53448cd-ddd7-4dd6-a657-c60bde629130___RS_HL 0190.JPG"  # à changer
result = predict_image(image_path)
print(f"L'image est : {result}")
