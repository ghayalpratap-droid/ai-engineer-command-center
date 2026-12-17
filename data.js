const blueprint=[
["ML foundations","Bridge your existing engineering skills to data science and statistical learning.","Python, NumPy, Pandas, SQL, scikit-learn, Git, Jupyter",[
["Python & data fluency","Build a reproducible Python environment; practice vectorized NumPy, Pandas and SQL; clean and profile a real dataset."],
["Math for ML","Review linear algebra, probability, distributions and gradient descent; implement linear regression from scratch."],
["Supervised learning","Train regression and classification baselines; use preprocessing pipelines, cross-validation and suitable metrics."],
["Applied ML","Tune models, identify leakage and bias; ship a tested inference API and write a results report."]]],
["Deep learning & NLP","Train and evaluate neural networks, understanding the architecture rather than treating models as black boxes.","PyTorch, tensors, CNNs, embeddings, transformers, Hugging Face",[
["PyTorch fundamentals","Implement tensor operations, autograd, datasets, training loops and checkpointing; debug loss curves."],
["Neural networks","Train MLP/CNN models; compare regularization, learning rates and overfitting mitigation."],
["NLP & transformers","Study tokenization, attention and embeddings; implement a small attention block and compare text models."],
["Model adaptation","Fine-tune a small text classifier; benchmark accuracy, latency and memory; document learning decisions."]]],
["LLM application engineering","Build robust LLM services with structured interfaces, retrieval and measurable evaluation.","LLM APIs, structured output, embeddings, FAISS, pgvector, RAG, FastAPI",[
["LLM APIs & prompting","Build a typed service that uses structured output, timeouts, retries, token budgets and prompt versioning."],
["Retrieval systems","Implement chunking, embeddings and metadata; index documents and measure retrieval relevance."],
["RAG pipelines","Build a citation-backed Q&A pipeline with reranking, abstention and a grounded evaluation dataset."],
["LLM evaluation","Measure correctness, groundedness, latency and cost; add regression tests and prompt-injection defenses."]]],
["Agentic AI & automation","Implement constrained tool use and orchestrate workflows with explicit state and human oversight.","Tool calling, LangGraph, MCP concepts, state machines, queues, evaluations",[
["Tool calling & schemas","Expose typed tools with input validation; test routing, errors, retries and least privilege."],
["Agent workflows","Build a stateful multi-step workflow with checkpoints, routing and human approval."],
["Reliability & safety","Add permission boundaries, budget limits, untrusted-input handling, audit logs and red-team tests."],
["Agent integration","Deliver an auditable task automation service; benchmark against a deterministic baseline."]]],
["MLOps & AI infrastructure","Make AI work deployable, observable and reproducible under realistic operating constraints.","Docker, CI/CD, MLflow, cloud ML, Kubernetes basics, monitoring",[
["Reproducible delivery","Containerize ML services; version data and models; automate tests and model artifacts."],
["Cloud deployment","Deploy a small service on a chosen cloud; configure identity, secrets, network controls and budget alerts."],
["Serving & performance","Profile CPU/GPU inference, batching and caching; run load tests and document tradeoffs."],
["Observability & governance","Instrument traces, model quality and drift; define SLOs, rollback and incident procedures."]]],
["Advanced AI systems","Select architectures and optimize quality, cost, security and system behavior at scale.","LoRA, quantization, multimodal AI, model routing, AI security, distributed systems",[
["Efficient model adaptation","Compare prompting, RAG and parameter-efficient fine-tuning; evaluate small-model quantization on feasible hardware."],
["Multimodal systems","Build an image/document extraction prototype with confidence checks and human review."],
["System architecture","Design a scalable AI service with model routing, asynchronous jobs, caching and cost controls."],
["Security & evaluation","Threat-model your AI application; test data exposure and prompt injection; strengthen observability."]]],
["Portfolio & interview readiness","Consolidate your work into a compelling engineering portfolio and demonstrate production judgment.","System design, capstone, benchmarks, technical writing, interview practice",[
["Capstone scope","Choose a real workflow; specify requirements, architecture, evaluation metrics and milestones."],
["Capstone implementation","Integrate retrieval, safe tool use, persistence and evaluation; release an end-to-end MVP."],
["Production hardening","Add monitoring, load tests, accessibility, security checks, documentation and deployment instructions."],
["Career readiness","Publish a case study and demo; rehearse ML/LLM system design and coding interviews; target roles and prepare a resume."]]]
];
const projects=[
["Predictive ML service","Month 1","A reproducible model with a real dataset and tested API.","Dataset and EDA|Baseline model and cross-validation|Inference API and tests|Model card and metrics"],
["Neural text classifier","Month 2","A small PyTorch/Hugging Face model with honest performance evaluation.","Training pipeline|Baseline comparison|Fine-tuning and evaluation|Reproducible README"],
["Citation-backed RAG assistant","Month 3","A deployable document Q&A tool that can abstain and cite evidence.","Ingestion and vector index|Retrieval and citations|Evaluation dataset|Cost, latency and quality report"],
["Human-in-the-loop AI workflow","Month 4","A stateful tool-using agent with safe boundaries.","Typed tools|Orchestration and checkpoints|Human approval and audit|Failure and security tests"],
["Production model serving pipeline","Month 5","An observable, containerized prediction or LLM service.","Docker and CI/CD|Cloud deployment|Load test and SLOs|Monitoring and rollback"],
["Multimodal AI prototype","Month 6","A cost-conscious document or image processing application.","Architecture and model selection|Extraction pipeline|Evaluation and failure handling|Security and cost report"],
["AI engineering capstone","Month 7","A polished end-to-end system demonstrating engineering depth.","Requirements and design|MVP and integrations|Production hardening|Public case study and demo"]
];
const certs=[
["AWS ML engineering certification track","Primary candidate · Month 5","Cloud ML pipelines, deployment, monitoring and security. Verify the current exam title and blueprint with AWS."],
["Google Cloud ML engineering certification track","Alternative · Month 5–6","Choose instead of AWS if GCP is your target. Verify current exam requirements."],
["Databricks ML certification track","Optional · Month 6","Practice ML lifecycle and data platform workflows if relevant to your target roles."],
["Kubernetes CKA or equivalent","Optional · Month 6","Pursue only if infrastructure-heavy AI roles are your goal; prioritize projects first."],
["AI/ML foundations learning credential","Optional · Month 2","Use a course completion credential to reinforce theory, not as a substitute for project evidence."]
];
const skills=[
["Python for ML","Foundations",1,4],["Statistics & linear algebra","Foundations",0,3],["Data engineering & SQL","Foundations",2,4],["Classical ML & evaluation","Machine learning",0,4],["PyTorch & deep learning","Machine learning",0,4],["NLP & transformer architecture","Machine learning",0,3],["LLM APIs & prompt design","LLM systems",0,4],["Embeddings & RAG","LLM systems",0,4],["LLM evaluation & safety","LLM systems",0,4],["Agents & tool orchestration","LLM systems",0,4],["Cloud ML & MLOps","Production",1,4],["CI/CD & containers","Production",2,4],["Inference optimization","Production",0,3],["AI security & governance","Production",0,4],["System design & communication","Career",2,4]
];
let uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function initial(){return {version:1,start:"2026-12-17",daily:4.5,days:6,phases:blueprint.map(([title,desc,tech,weeks],i)=>({id:"p"+i,title,desc,tech,weeks:weeks.map(([title,desc],j)=>({id:"w"+(i*4+j+1),title,tasks:[{id:"t"+(i*4+j+1)+"a",title:desc,done:false},{id:"t"+(i*4+j+1)+"b",title:"Complete a hands-on exercise and commit evidence to your learning repository.",done:false},{id:"t"+(i*4+j+1)+"c",title:"Review results, explain key tradeoffs, and note what to improve.",done:false}]}))})),projects:projects.map(([title,phase,desc,tasks],i)=>({id:"pr"+i,title,phase,desc,tasks:tasks.split("|").map((title,j)=>({id:"m"+i+j,title,done:false}))})),certs:certs.map(([title,when,desc],i)=>({id:"c"+i,title,when,desc,tasks:["Review official current objectives","Complete study and hands-on labs","Take practice assessment","Complete exam or credential"].map((title,j)=>({id:"c"+i+j,title,done:false}))})),skills:skills.map(([title,group,level,target],i)=>({id:"s"+i,title,group,level,target})),logs:[]}}
