# Viva Questions and Answers

1. What problem does your project solve?
   - It provides AI-assisted brain tumor detection from MRI scans with secure workflows and analytics.

2. Why did you use CNN?
   - CNNs are best for image classification because they learn spatial features effectively.

3. How do you ensure security?
   - JWT authentication, password hashing with bcrypt, and protected routes.

4. What database is used and why?
   - SQLite for simplicity and portability in academic projects.

5. How is the model integrated into the backend?
   - The model is loaded once and used to predict on uploaded images; results are stored in DB.

6. What are the classes predicted?
   - No Tumor, Glioma, Meningioma, Pituitary.

7. What future improvements can be added?
   - Use cloud deployment, add DICOM support, improve model with ensemble learning.

8. How does the upload system work?
   - Frontend sends the image, backend stores it and sends it to the model for inference.

9. What APIs are exposed?
   - /register, /login, /upload, /predict, /history.

10. How is the prediction confidence calculated?
   - The model softmax output provides probability; max value is used as confidence.
