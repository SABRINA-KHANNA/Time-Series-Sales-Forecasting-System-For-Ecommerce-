
# A Major Project Synopsis on
## Hybrid Model of Bi-LSTM and CNN with Attention Mechanism for Multivariate Time Series Forecasting and Explainable Sales Intelligence in E-commerce

---

**Submitted to**
Manipal University Jaipur
Towards the partial fulfilment for the Award of the Degree of

**BACHELOR OF TECHNOLOGY**
In Information Technology
2025–2026

---

**By**
Sabrina Khanna
229302589

---

**Under the guidance of**
Mr. Rohit Kumar Gupta
Department of Information Technology
School of Computer Science and Engineering
Manipal University Jaipur
Jaipur, Rajasthan

---

## Abstract

This research proposes an advanced hybrid deep learning framework that integrates Bidirectional Long Short-Term Memory (Bi-LSTM) and Convolutional Neural Network (CNN) architectures, augmented with a Multi-Head Self-Attention mechanism, for multivariate time series forecasting in the context of e-commerce sales prediction. The proposed system extends beyond pure forecasting by incorporating an Explainable Artificial Intelligence (XAI) layer using SHAP (SHapley Additive exPlanations), enabling interpretable and transparent model predictions. An automated hyperparameter optimization pipeline using Bayesian Optimization is integrated to systematically improve model performance. A real-time interactive dashboard — built using Flask and Plotly — is developed to deploy the trained model as a web application, enabling business users to visualize forecasts, feature importance, and anomaly signals without any programming knowledge.

The proposed system addresses key challenges: accurately capturing non-linear, multivariate temporal patterns; providing explainability for stakeholders; automating model tuning; and delivering predictions through a production-ready deployment. Performance is benchmarked against ARIMA, Prophet, standalone LSTM, CNN, and BiLSTM models across multiple evaluation metrics. An ablation study isolates the contribution of each model component. The outcome of this study aims to support data-driven decision-making, inventory optimization, and strategic planning in competitive e-commerce environments.

---

## Table of Contents

| Section | Title | Page |
|---------|-------|------|
| — | Abstract | 2 |
| 1 | Introduction | 5 |
| 1.1 | Overview of Time Series Analysis in E-commerce | 5 |
| 1.2 | Limitations of Traditional Forecasting Techniques | 5 |
| 1.3 | Role of Machine Learning and Deep Learning | 6 |
| 2 | Motivation | 6 |
| 2.1 | Need for Accurate E-commerce Sales Forecasting | 6 |
| 2.2 | Advantages of Hybrid Deep Learning Models | 7 |
| 2.3 | Academic and Industrial Relevance | 7 |
| 3 | Project Objectives | 8 |
| 3.1 | Aim of the Project | 8 |
| 3.2 | Specific Objectives | 8 |
| 4 | Proposed System and Novelty | 9 |
| 4.1 | Limitations of Prior Work | 9 |
| 4.2 | Key Innovations in the Proposed System | 9 |
| 5 | Methodology | 10 |
| 5.1 | Dataset Description and Sources | 10 |
| 5.2 | Data Preprocessing and Feature Engineering | 10 |
| 5.3 | Proposed Hybrid CNN–BiLSTM–Attention Architecture | 11 |
| 5.4 | Explainability Layer (SHAP-based XAI) | 12 |
| 5.5 | Automated Hyperparameter Optimization | 12 |
| 5.6 | Anomaly Detection Module | 12 |
| 5.7 | Deployment — Real-Time Forecasting Dashboard | 13 |
| 5.8 | Model Training and Validation Strategy | 13 |
| 5.9 | Ablation Study | 13 |
| 5.10 | Performance Evaluation and Benchmarking | 14 |
| 6 | Resources | 14 |
| 6.1 | Hardware Requirements | 14 |
| 6.2 | Software Requirements | 14 |
| 7 | Expected Outcomes | 15 |
| 8 | Bibliography | 15 |
| 9 | Timeline (12 Months) | 16 |

---

## List of Tables

| Table | Description | Page |
|-------|-------------|------|
| Table 1 | Comparison of Baseline vs Proposed Approaches | 9 |
| Table 2 | Dataset Summary | 10 |
| Table 3 | Ablation Study Configuration | 13 |
| Table 4 | Performance Evaluation Metrics | 14 |
| Table 5 | Hardware Requirements | 14 |
| Table 6 | Software Requirements | 14 |
| Table 7 | Project Timeline (12 Months) | 16 |

---

## List of Abbreviations

| Abbreviation | Full Form |
|---|---|
| CNN | Convolutional Neural Network |
| Bi-LSTM | Bidirectional Long Short-Term Memory |
| LSTM | Long Short-Term Memory |
| DTW | Dynamic Time Warping |
| RNN | Recurrent Neural Network |
| SAX | Symbolic Aggregate approXimation |
| TSC | Time Series Classification |
| FCN | Fully Convolutional Network |
| ARIMA | Autoregressive Integrated Moving Average |
| SARIMA | Seasonal AutoRegressive Integrated Moving Average |
| XAI | Explainable Artificial Intelligence |
| SHAP | SHapley Additive exPlanations |
| MHA | Multi-Head Attention |
| BO | Bayesian Optimization |
| MAE | Mean Absolute Error |
| RMSE | Root Mean Squared Error |
| MAPE | Mean Absolute Percentage Error |
| API | Application Programming Interface |
| REST | Representational State Transfer |
| EDA | Exploratory Data Analysis |

---

## 1. Introduction

### 1.1 Overview of Time Series Analysis in E-commerce

Time series analysis is a fundamental technique used in the e-commerce domain to study data recorded over successive time intervals for the purpose of identifying patterns and predicting future trends. In e-commerce, sales data is generated continuously and reflects changes in customer demand, product popularity, seasonal variations, and promotional activities. Accurate analysis of such time-dependent data is essential for effective inventory management, demand forecasting, supply chain optimization, and strategic business planning.

Traditionally, statistical models such as Autoregressive Integrated Moving Average (ARIMA) and Exponential Smoothing have been widely adopted for sales forecasting tasks. These methods rely on historical data patterns to estimate future values and have proven effective for relatively simple and stable datasets. However, the rapid growth of online retail platforms has led to the generation of massive volumes of complex and highly dynamic data, making forecasting a more challenging task than before.

Modern e-commerce platforms also generate rich contextual signals — click-through rates, review sentiment scores, competitor pricing, logistics data, and macroeconomic indicators — that traditional statistical methods are entirely unable to incorporate. Leveraging these multivariate signals alongside historical sales data requires architectures capable of modeling complex, non-linear, and multi-dimensional temporal relationships simultaneously.

### 1.2 Limitations of Traditional Forecasting Techniques

Despite their widespread use, traditional time series forecasting methods face several limitations when applied to modern e-commerce datasets. These methods often assume linear relationships and stationarity in data, which may not hold true in real-world e-commerce scenarios. Sales data in online retail environments is influenced by multiple interacting factors, including customer behaviour, market trends, promotions, and external economic conditions, leading to non-linear and volatile patterns.

Additionally, traditional statistical models struggle to handle multivariate time series data effectively, where multiple variables simultaneously impact sales performance. As a result, these models may fail to capture complex dependencies and interactions within the data, leading to reduced forecasting accuracy. The inability of conventional approaches to adapt to rapidly changing market dynamics has highlighted the need for more flexible and intelligent forecasting techniques.

A further limitation of traditional models is their lack of interpretability in the context of complex input features. In enterprise forecasting, business stakeholders require not only accurate predictions but also actionable explanations of why a model predicts a particular sales trajectory. This explainability gap makes traditional models unsatisfactory despite their mathematical simplicity.

### 1.3 Role of Machine Learning and Deep Learning in Sales Forecasting

To overcome the shortcomings of traditional methods, machine learning techniques have been increasingly adopted for time series forecasting in e-commerce. Machine learning models have the ability to learn patterns directly from data without relying on rigid assumptions. Early approaches, such as linear regression and decision tree-based models, demonstrated improved performance compared to statistical techniques. However, their limited capacity to model temporal dependencies restricted their effectiveness in handling sequential data.

Deep learning has emerged as a powerful solution for analyzing complex and high-dimensional datasets. Long Short-Term Memory (LSTM) networks are specifically designed to process sequential data and capture long-term temporal dependencies. Convolutional Neural Networks (CNNs), although originally developed for image processing, have been successfully adapted for time series analysis due to their ability to extract meaningful local and spatial features.

More recently, attention mechanisms — originating from natural language processing (Vaswani et al., 2017) — have been applied to time series models to allow the model to dynamically weight the importance of different time steps. This development significantly improves forecasting for irregular and event-driven time series, such as e-commerce sales data influenced by flash sales or holiday promotions.

---

## 2. Motivation

### 2.1 Need for Accurate E-commerce Sales Forecasting

Accurate sales forecasting is a critical requirement for e-commerce businesses operating in highly competitive and dynamic markets. Reliable predictions of future sales enable organizations to manage inventory efficiently, reduce operational costs, minimize stock shortages or overstocking, and improve customer satisfaction. As e-commerce platforms deal with large-scale and continuously evolving datasets, forecasting inaccuracies can lead to financial losses and inefficient decision-making.

The global e-commerce market is expected to surpass USD 7 trillion by 2025. At this scale, even marginal improvements in forecast accuracy translate to billions in operational savings. Despite this economic importance, a large proportion of e-commerce businesses continue to rely on outdated univariate models that fail to exploit the richness of modern sales data. This gap creates a compelling need for advanced, hybrid forecasting solutions that are both accurate and accessible.

### 2.2 Advantages of Hybrid Deep Learning Models

Hybrid deep learning models have gained significant attention due to their ability to combine the strengths of different neural network architectures. CNN layers capture local, spatially invariant features from multivariate input matrices, functioning as automatic feature selectors. BiLSTM layers process the transformed features temporally in both directions, accumulating context from past and future time windows. When augmented with a Multi-Head Self-Attention (MHA) mechanism, the model further gains the ability to focus on the most informative time steps, particularly capturing the effect of sparse promotional events and holidays on sales trajectories.

This three-component architecture is fundamentally more expressive than any single model, yet can be made computationally efficient through careful design. The combination allows the system to simultaneously learn short-term local patterns (via CNN), long-range temporal context (via BiLSTM), and event-driven attention patterns (via MHA) within a unified end-to-end trainable framework.

### 2.3 Academic and Industrial Relevance of the Proposed Work

From an academic perspective, this project contributes to research at the intersection of deep learning and time series analysis. It explores the integration of three distinct paradigms — convolution, recurrence, and attention — and investigates how they interact in the presence of real-world, noisy, multivariate e-commerce data. The addition of an XAI layer using SHAP values contributes to a growing body of literature on interpretable machine learning.

From an industrial standpoint, the proposed work has direct applicability to e-commerce businesses. The deployment component — a REST API and interactive web dashboard — transforms the research model into a usable product. Organizations can upload new sales data, receive forecasts, and understand the primary drivers of predicted sales peaks or troughs without requiring technical expertise. Additionally, the integrated anomaly detection module alerts businesses to unusual deviations in sales trends, enabling proactive rather than reactive decision-making.

---

## 3. Project Objectives

### 3.1 Aim of the Project

The primary aim of this project is to design, implement, evaluate, and deploy a hybrid deep learning framework that integrates CNN, Bidirectional LSTM, and Multi-Head Self-Attention for multivariate time series forecasting and explainable sales intelligence in e-commerce. The project seeks to produce not merely a research model, but a complete, production-ready forecasting system that is interpretable, automated, and accessible via a web interface.

### 3.2 Specific Objectives

- To conduct a comprehensive survey of existing time series forecasting and classification techniques, covering statistical models, classical machine learning approaches, and state-of-the-art deep learning architectures.
- To perform thorough Exploratory Data Analysis (EDA) on real-world e-commerce datasets to understand sales patterns, seasonality, outliers, and the relationship between contextual variables and sales outcomes.
- To design and implement a hybrid CNN–BiLSTM–Attention model architecture for multivariate time series forecasting.
- To integrate a Multi-Head Self-Attention mechanism to enable dynamic focus on salient time steps within the input sequence.
- To implement an Explainable Artificial Intelligence (XAI) module using SHAP values, enabling feature-level interpretability of model predictions.
- To develop and integrate an automated hyperparameter optimization pipeline using Bayesian Optimization with Optuna to systematically tune model configuration.
- To build an anomaly detection sub-module capable of identifying unusual spikes or drops in sales data using statistical thresholds and reconstruction-based error analysis.
- To develop and deploy a real-time interactive forecasting dashboard using Flask and Plotly/Dash, enabling end-users to upload data, receive predictions, and view SHAP-based explanations through a browser interface.
- To conduct a rigorous ablation study to quantify the individual contribution of each model component (CNN alone, BiLSTM alone, Attention alone, and combined configurations).
- To benchmark the proposed model's performance against ARIMA, Facebook Prophet, standalone LSTM, standard CNN, and BiLSTM baselines using MAE, RMSE, and MAPE metrics.
- To assess cross-dataset generalizability by evaluating the trained model on a secondary e-commerce dataset different from the primary training source.

---

## 4. Proposed System and Novelty

### 4.1 Limitations of Prior Work

**Table 1: Comparison of Baseline vs Proposed Approaches**

| Approach | Handles Multivariate | Long-Term Dependencies | Spatial Features | Attention | Explainability | Deployment |
|---|---|---|---|---|---|---|
| ARIMA | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Facebook Prophet | Partial | Partial | ✗ | ✗ | ✗ | ✗ |
| Standalone LSTM | ✔ | ✔ | ✗ | ✗ | ✗ | ✗ |
| Standalone CNN | ✔ | ✗ | ✔ | ✗ | ✗ | ✗ |
| BiLSTM | ✔ | ✔ | ✗ | ✗ | ✗ | ✗ |
| **Proposed System** | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |

### 4.2 Key Innovations in the Proposed System

1. **Attention-Augmented Hybrid Architecture** — Multi-Head Self-Attention is added after the BiLSTM layers to allow the model to assign dynamic weights to different time steps. This is especially beneficial for e-commerce data, where brief promotional events disproportionately affect sales.
2. **Explainability via SHAP** — Unlike most forecasting models that are black-boxes, the proposed system generates SHAP waterfall and summary plots to explain which input features (oil price, holiday flag, transactions, lag features) most strongly influenced each forecast.
3. **Bayesian Hyperparameter Optimization** — Rather than manual grid search, Optuna-based Bayesian Optimization is used to explore the search space efficiently and find near-optimal hyperparameter configurations.
4. **Anomaly Detection Module** — A separate sub-module identifies statistically significant deviations in sales patterns using Z-score thresholding and LSTM-based reconstruction error, flagging anomalous periods for business review.
5. **Production-Ready Deployment** — The final model is packaged as a Flask REST API with a Plotly Dash frontend, enabling non-technical users to interact with forecasts through a web browser.

---

## 5. Methodology

### 5.1 Dataset Description and Sources

**Table 2: Dataset Summary**

| Dataset | Source | Key Features | Volume |
|---|---|---|---|
| Store Sales — Time Series Forecasting | Kaggle (Corporación Favorita) | Sales, Store, Family, Holiday, Oil Price, Transactions | 3M+ rows |
| Online Retail Dataset | UCI Machine Learning Repository | Invoice, Quantity, UnitPrice, Country, CustomerID | 541,909 rows |

The primary dataset is the Kaggle Store Sales competition dataset from **Corporación Favorita**, a large Ecuadorian grocery chain. It contains daily sales figures across 54 stores, 33 product families, and spans 5 years. Supplementary files include oil price data, Ecuadorian holiday calendars, store metadata, and daily transaction counts. The second dataset (UCI Online Retail) will be used for cross-dataset generalizability testing.

### 5.2 Data Preprocessing and Feature Engineering

Data preprocessing encompasses the following systematic stages:

**Stage 1 — Data Cleaning:**
- Backward-fill missing oil price values (sparse time series)
- Normalize transferred holidays (re-attribute to actual observed date)
- Remove duplicate records and resolve store-level metadata conflicts
- Outlier detection using IQR-based thresholding per product family

**Stage 2 — Feature Engineering:**
- **Temporal features:** day of week, day of month, week of year, month, quarter, year
- **Lag features:** 1-day, 7-day, 14-day, 30-day lagged sales values
- **Rolling statistics:** 7-day and 30-day rolling mean, rolling standard deviation, rolling min/max of sales
- **Holiday encoding:** binary flag for national holidays, bridge holidays, regional holidays
- **Interaction features:** oil price × holiday flag, transactions × store cluster

**Stage 3 — Normalization:**
- MinMaxScaler applied to all numerical features, scaling to [0, 1]
- Separate scaler instances saved per feature for inverse transformation during evaluation

**Stage 4 — Windowing and Sequence Construction:**
- Sliding window approach with configurable look-back period (default: 30 days)
- Series-to-supervised transformation using `series_to_supervised()` utility
- Chronological train / validation / test split (no shuffling to prevent data leakage)
  - Training: Years 1–3
  - Validation: Year 4
  - Test: Year 5 (final holdout)

### 5.3 Proposed Hybrid CNN–BiLSTM–Attention Architecture

The model architecture is a sequential deep learning pipeline comprising four major functional blocks:

```
Input Layer  (batch_size, time_steps=30, n_features)
      │
      ▼
┌─────────────────────────────────────┐
│  BLOCK 1: Temporal Feature Extractor│
│  Conv1D (filters=64, kernel=3,      │
│          activation=ReLU,           │
│          padding=same)              │
│  BatchNormalization                 │
│  Conv1D (filters=64, kernel=3,      │
│          activation=ReLU)           │
│  MaxPooling1D (pool_size=2)         │
│  Dropout (0.2)                      │
└─────────────────────────────────────┘
      │
      ▼
┌─────────────────────────────────────┐
│  BLOCK 2: Bidirectional LSTM Encoder│
│  Bidirectional LSTM (units=128,     │
│                  return_seq=True)   │
│  Bidirectional LSTM (units=64,      │
│                  return_seq=True)   │
│  Dropout (0.3)                      │
└─────────────────────────────────────┘
      │
      ▼
┌─────────────────────────────────────┐
│  BLOCK 3: Multi-Head Self-Attention │
│  MultiHeadAttention (heads=4,       │
│                  key_dim=32)        │
│  Add + LayerNormalization           │
│  GlobalAveragePooling1D             │
└─────────────────────────────────────┘
      │
      ▼
┌─────────────────────────────────────┐
│  BLOCK 4: Prediction Head           │
│  Dense (64, activation=ReLU)        │
│  Dropout (0.2)                      │
│  Dense (1, activation=linear)       │
└─────────────────────────────────────┘
      │
      ▼
Output: Predicted Daily Average Sales
```

**Training Configuration:**
- Optimizer: Adam (lr=0.0001, with ReduceLROnPlateau callback)
- Loss: Mean Squared Error (MSE)
- Metrics: MAE, RMSE
- Batch size: 64
- Epochs: up to 150 with EarlyStopping (patience=15)
- Callbacks: ModelCheckpoint (save best weights), TensorBoard logging

### 5.4 Explainability Layer (SHAP-Based XAI)

After training, a SHAP DeepExplainer is applied to the trained model to generate feature importance explanations for individual predictions. This module produces:

- **SHAP Summary Plots:** Global feature importance ranking across the entire test set
- **SHAP Waterfall Plots:** Local explanation for individual time periods, showing each feature's contribution to a specific prediction
- **SHAP Force Plots:** Interactive visualizations embedded in the web dashboard showing positive and negative feature contributions

The XAI layer enables business users to answer questions such as: *"Why did the model predict a 30% sales spike on this date?"* — and receive an answer such as: *"The dominant drivers were the holiday event (+42%), a 14-day lag sales surge (+28%), and rising oil prices (−8%)."*

### 5.5 Automated Hyperparameter Optimization

Rather than exhaustive grid search, an Optuna-based Bayesian Optimization loop is used to tune the following hyperparameters:

| Hyperparameter | Search Range |
|---|---|
| CNN filters | {32, 64, 128} |
| CNN kernel size | {2, 3, 5} |
| BiLSTM units (layer 1) | {64, 128, 256} |
| BiLSTM units (layer 2) | {32, 64, 128} |
| Attention heads | {2, 4, 8} |
| Dropout rate | [0.1, 0.5] |
| Learning rate | [1e-5, 1e-2] (log scale) |
| Batch size | {32, 64, 128} |
| Look-back window | {14, 21, 30, 60} |

The optimizer runs for 80 trials, each evaluated on validation RMSE. The best configuration is then used for final model training and evaluation.

### 5.6 Anomaly Detection Module

An independent anomaly detection sub-module is built to flag unusual sales events in the time series. Two complementary approaches are implemented:

1. **Statistical Anomaly Detection:** Rolling Z-score analysis with a threshold of ±2.5 standard deviations from a 30-day rolling mean. Dates exceeding this threshold are flagged as anomalous.
2. **Reconstruction-Based Anomaly Detection:** A separate lightweight LSTM Autoencoder is trained on normal (non-event) sales sequences. During inference, reconstruction error (MSE) is computed. Time windows with reconstruction error above the 95th percentile are classified as anomalous.

Detected anomalies are visualized in the dashboard as red markers overlaid on the forecast plot, allowing supply chain teams to investigate root causes of unusual sales behaviour.

### 5.7 Deployment — Real-Time Forecasting Dashboard

The trained model and associated modules are packaged into a production-ready web application:

- **Backend:** Flask REST API that accepts CSV uploads, runs the preprocessing pipeline, performs inference, computes SHAP values, and returns JSON results
- **Frontend:** Plotly Dash application providing:
  - Interactive forecast plot (actual vs predicted with confidence interval)
  - SHAP summary bar chart for global feature importance
  - Anomaly markers overlay on forecast timeline
  - Model performance metric cards (MAE, RMSE, MAPE)
  - Data upload panel for new CSV inputs
- **Deployment:** Containerized using Docker for portability; deployable on cloud platforms (Heroku / Render / AWS EC2)

The dashboard enables non-technical business stakeholders such as inventory managers, category managers, and supply chain analysts to interact with AI-driven forecasts without writing any code.

### 5.8 Model Training and Validation Strategy

The hybrid model will be trained using TensorFlow/Keras. A multi-phase training strategy is employed:

- **Phase 1 — Hyperparameter Search:** 80-trial Bayesian optimization on validation set
- **Phase 2 — Full Training:** Best configuration trained on train + validation combined, evaluated on held-out test set
- **Phase 3 — Cross-Dataset Transfer:** Model fine-tuned on the UCI Online Retail dataset to assess generalizability

Regularization techniques (Dropout, BatchNormalization, L2 weight decay) and EarlyStopping with patience=15 on validation loss are used to prevent overfitting. Training curves (loss / MAE across epochs) are logged with TensorBoard and embedded in the final report.

### 5.9 Ablation Study

**Table 3: Ablation Study Configurations**

| Configuration | CNN | BiLSTM | Attention | Description |
|---|---|---|---|---|
| Baseline-1 | ✗ | ✗ | ✗ | ARIMA baseline |
| Baseline-2 | ✗ | ✗ | ✗ | Facebook Prophet baseline |
| Config-A | ✔ | ✗ | ✗ | CNN only |
| Config-B | ✗ | ✔ | ✗ | BiLSTM only |
| Config-C | ✔ | ✔ | ✗ | CNN + BiLSTM (no Attention) |
| Config-D | ✗ | ✔ | ✔ | BiLSTM + Attention (no CNN) |
| **Config-E (Proposed)** | **✔** | **✔** | **✔** | **Full CNN–BiLSTM–Attention** |

Each configuration is trained under identical conditions (same data split, same training duration limit, same optimizer). RMSE, MAE, and MAPE are recorded for systematic comparison. This ablation study provides statistical justification for each architectural decision.

### 5.10 Performance Evaluation and Benchmarking

**Table 4: Performance Evaluation Metrics**

| Metric | Formula | Purpose |
|---|---|---|
| MAE | Mean(|y_actual − y_pred|) | Measures average absolute error magnitude |
| RMSE | √Mean((y_actual − y_pred)²) | Penalizes large errors more strongly |
| MAPE | Mean(|y_actual − y_pred| / y_actual) × 100 | Scale-independent percentage error |
| R² Score | 1 − SS_res/SS_tot | Explained variance ratio |

All predictions are inverse-transformed from normalized space to original sales scale before metric computation. Statistical significance of performance improvement is assessed using the Diebold–Mariano test.

---

## 6. Resources

### 6.1 Hardware Requirements

**Table 5: Hardware Requirements**

| Component | Minimum Specification | Recommended |
|---|---|---|
| Processor | Intel Core i5 (8th Gen) | Intel Core i7 / AMD Ryzen 7 |
| RAM | 8 GB | 16 GB or more |
| GPU | — (CPU only feasible) | NVIDIA GPU with 6 GB+ VRAM (RTX 3060 or better) |
| Storage | 50 GB HDD | 100 GB SSD |
| Internet | Required for dataset access and library installation | Stable broadband |

### 6.2 Software Requirements

**Table 6: Software Requirements**

| Category | Tool / Library | Version |
|---|---|---|
| Programming Language | Python | 3.9+ |
| Deep Learning Framework | TensorFlow / Keras | 2.10+ |
| Hyperparameter Optimization | Optuna | 3.x |
| Explainability | SHAP | 0.42+ |
| Data Processing | NumPy, Pandas | Latest stable |
| Visualization | Matplotlib, Seaborn, Plotly | Latest stable |
| Web Framework | Flask | 2.x |
| Dashboard | Plotly Dash | 2.x |
| Containerization | Docker | 24.x |
| Version Control | Git / GitHub | Latest |
| Development Environment | Jupyter Notebook / VS Code | Latest |
| Experiment Tracking | TensorBoard | Built into TensorFlow |
| OS | Windows 10/11 or Ubuntu 22.04 | Either |

---

## 7. Expected Outcomes

By the conclusion of this 12-month project, the following deliverables are expected:

1. A fully trained and validated **Hybrid CNN–BiLSTM–Attention forecasting model** achieving RMSE improvement of at least 15% over the best baseline model.
2. A published **SHAP-based explainability report** identifying the top-5 features driving e-commerce sales predictions.
3. A systematically conducted **ablation study report** documenting the quantitative contribution of each architectural component.
4. A **hyperparameter optimization report** comparing Bayesian optimization results against manual tuning.
5. A functional **anomaly detection module** evaluated on known promotional and holiday events in the dataset.
6. A **deployed web dashboard** (locally hosted or cloud-deployed) allowing real-time forecasting for uploaded CSV files.
7. A comprehensive **final project report** and presentation compliant with Manipal University Jaipur requirements.

---

## 8. Bibliography

- Ensafi, Y., Amin, S. H., Zhang, G., & Shah, B. (2022). Time-series forecasting of seasonal items sales using machine learning – A comparative analysis. *International Journal of Information Management Data Insights, 2*(1).
- Karim, F., Majumdar, S., & Darabi, H. (2019). Insights into LSTM fully convolutional networks for time series classification. *IEEE Access, 7*, 67718–67725.
- Khan, M., Wang, H., Riaz, A., Elfatyany, A., & Karim, S. (2021). Bidirectional LSTM-RNN based hybrid deep learning frameworks for time series classification. *Journal of Supercomputing, 77*(7), 7021–7045.
- Sirisha, B., Goud, K. K. C., & Rohit, B. T. V. S. (2022). A deep stacked bidirectional LSTM model for forecasting applications. *Procedia Computer Science, 218*, 2767–2775.
- Zhao, L., Mo, C., Ma, J., Chen, Z., & Yao, C. (2022). LSTM-MFCN: A time series classifier based on multi-scale spatial–temporal features. *Computer Communications, 182*, 52–59.
- Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., & Polosukhin, I. (2017). Attention is all you need. *Advances in Neural Information Processing Systems, 30*.
- Akiba, T., Sano, S., Yanase, T., Ohta, T., & Koyama, M. (2019). Optuna: A next-generation hyperparameter optimization framework. *Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining*.
- Lundberg, S. M., & Lee, S.-I. (2017). A unified approach to interpreting model predictions. *Advances in Neural Information Processing Systems, 30*.
- Taylor, S. J., & Letham, B. (2018). Forecasting at scale. *The American Statistician, 72*(1), 37–45.
- Salinas, D., Flunkert, V., Gasthaus, J., & Januschowski, T. (2020). DeepAR: Probabilistic forecasting with autoregressive recurrent networks. *International Journal of Forecasting, 36*(3), 1181–1191.

---

## 9. Timeline (12 Months)

The proposed project is planned to be completed over a period of **twelve months**. The work is logically divided into seven major phases, carried out systematically to ensure thorough research, rigorous implementation, and high-quality final deliverables.

**Table 7: Project Timeline (12 Months)**

| Activity | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 | M9 | M10 | M11 | M12 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Phase 1: Research & Planning** | | | | | | | | | | | | |
| Literature Review (Forecasting, DL, Attention, XAI) | ✔ | ✔ | | | | | | | | | | |
| Problem Definition and Scope Finalization | ✔ | | | | | | | | | | | |
| Dataset Identification and Access | ✔ | ✔ | | | | | | | | | | |
| **Phase 2: Data & EDA** | | | | | | | | | | | | |
| Exploratory Data Analysis (EDA) | | ✔ | ✔ | | | | | | | | | |
| Data Cleaning and Preprocessing | | | ✔ | | | | | | | | | |
| Feature Engineering (Lags, Rolling Stats, Encoding) | | | ✔ | ✔ | | | | | | | | |
| **Phase 3: Baseline Models** | | | | | | | | | | | | |
| ARIMA and Prophet Baseline Implementation | | | | ✔ | | | | | | | | |
| Standalone CNN Baseline | | | | ✔ | | | | | | | | |
| Standalone BiLSTM Baseline | | | | ✔ | ✔ | | | | | | | |
| **Phase 4: Proposed Model** | | | | | | | | | | | | |
| CNN–BiLSTM–Attention Architecture Design | | | | | ✔ | | | | | | | |
| Bayesian Hyperparameter Optimization (Optuna) | | | | | ✔ | ✔ | | | | | | |
| Full Hybrid Model Training and Validation | | | | | | ✔ | ✔ | | | | | |
| **Phase 5: Advanced Modules** | | | | | | | | | | | | |
| SHAP Explainability Module Integration | | | | | | | ✔ | | | | | |
| Anomaly Detection Module Development | | | | | | | ✔ | ✔ | | | | |
| Cross-Dataset Generalizability Evaluation (UCI) | | | | | | | | ✔ | | | | |
| **Phase 6: Ablation Study & Deployment** | | | | | | | | | | | | |
| Ablation Study (All Configurations) | | | | | | | | ✔ | ✔ | | | |
| Comparative Benchmarking and Statistical Testing | | | | | | | | | ✔ | | | |
| Flask REST API and Plotly Dashboard Development | | | | | | | | | ✔ | ✔ | | |
| Docker Containerization and Deployment | | | | | | | | | | ✔ | | |
| **Phase 7: Reporting & Presentation** | | | | | | | | | | | | |
| Results Analysis and Visualization | | | | | | | | | | ✔ | ✔ | |
| Report Writing and Documentation | | | | | | | | | | | ✔ | ✔ |
| Final Presentation and Viva Preparation | | | | | | | | | | | | ✔ |

---

*Submitted as a Major Project Synopsis for the partial fulfilment of the requirements of the Bachelor of Technology degree in Information Technology at Manipal University Jaipur.*

*Author: Sabrina Khanna (229302589)*
*Guide: Mr. Rohit Kumar Gupta*
*Academic Year: 2025–2026*
