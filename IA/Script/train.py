import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms, models
from torch.utils.data import DataLoader
import os

# =======================
# 1. Hyperparamètres
# =======================
print(torch.cuda.is_available())
print(torch.cuda.get_device_name(0))
batch_size = 16
epochs = 5
learning_rate = 0.001
data_dir = "C:/portfolio/algeria2.0/IA/PlantVillage"  # chemin relatif depuis Script/

# =======================
# 2. Transformations
# =======================
train_transforms = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.RandomHorizontalFlip(),
    transforms.ToTensor()
])

val_transforms = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

# =======================
# 3. Séparer train / val
# =======================
# torchvision n'a pas split automatique, donc on utilisera ImageFolder
full_dataset = datasets.ImageFolder(data_dir, transform=train_transforms)
num_train = int(0.8 * len(full_dataset))
num_val = len(full_dataset) - num_train
train_dataset, val_dataset = torch.utils.data.random_split(full_dataset, [num_train, num_val])

train_loader = DataLoader(train_dataset, batch_size=batch_size, shuffle=True)
val_loader = DataLoader(val_dataset, batch_size=batch_size, shuffle=False)

# =======================
# 4. Modèle
# =======================
num_classes = len(full_dataset.classes)
model = models.resnet18(pretrained=True)
model.fc = nn.Linear(model.fc.in_features, num_classes)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model = model.to(device)

# =======================
# 5. Loss et Optimizer
# =======================
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=learning_rate)

# =======================
# 6. Boucle d'entraînement
# =======================
for epoch in range(epochs):
    model.train()
    running_loss = 0.0
    for images, labels in train_loader:
        images, labels = images.to(device), labels.to(device)
        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
        running_loss += loss.item() * images.size(0)
    
    epoch_loss = running_loss / len(train_loader.dataset)
    print(f"Epoch [{epoch+1}/{epochs}], Loss: {epoch_loss:.4f}")
    
    # Validation
    model.eval()
    correct = 0
    total = 0
    with torch.no_grad():
        for images, labels in val_loader:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            _, predicted = torch.max(outputs, 1)
            total += labels.size(0)
            correct += (predicted == labels).sum().item()
    print(f"Validation Accuracy: {100 * correct / total:.2f}%")

# =======================
# 7. Sauvegarder le modèle et les classes
# =======================
torch.save(model.state_dict(), "resnet18_agri.pth")
torch.save(full_dataset.classes, "classes.pth")
print("Modèle et classes sauvegardés !")
