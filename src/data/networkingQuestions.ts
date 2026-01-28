
const questionsDatabase = {
  1: {
    name: 'General Questions',
    fresher: [
      "Tell me something about yourself.",
      "What is your educational background?",
      "Why are you interested in cloud computing or Azure?",
      "What do you know about Azure or cloud services?",
      "What are your strengths?",
      "What is one weakness you're working on improving?",
      "Have you done any projects or internships related to cloud or IT?",
      "What tools or technologies have you learned so far?",
      "Are you comfortable working in shifts or on-call support?",
      "What is your understanding of a ticketing system?",
      "How do you handle pressure or tight deadlines?",
      "Are you open to learning new technologies and certifications?",
      "How do you stay updated with current tech trends?",
      "Why should we hire you as a fresher?",
      "Where do you see yourself in the next 2 to 3 years?"
    ],
    experienced: [
      "Tell me something about yourself?",
      "What are your roles and responsibilities?",
      "What is your daily activity in your company?",
      "Which project are you working on now?",
      "Which company are you working for?",
      "What is your designation?",
      "Which ticketing tool are you using in your company?",
      "Tell me something about your company.",
      "How long have you worked for this company?",
      "What is the address of your company?",
      "What are your total years of experience?",
      "Who provides the project details?",
      "Can you explain any errors/challenges/issues you faced?",
      "What is your strength?",
      "What is your weakness?"
    ]
  },

  2: {
    name: 'Azure Virtual Network',
    fresher: [
      'What is Microsoft Azure and what are its core services?',
      'Explain the difference between IaaS, PaaS, and SaaS in Azure.',
      'What is Azure Resource Manager (ARM)?',
      'How do you secure Azure resources?',
      'What is a Virtual Network (VNet) in Azure?',
      'What is the purpose of a Virtual Network in Azure?',
      'How do you create a Virtual Network in Azure?',
      'What are the components of a Virtual Network?',
      'What is a subnet in Azure?',
      'How do you create a subnet in a Virtual Network?',
      'What is the difference between a public and private IP address in Azure?',
      'What are Azure availability zones and regions?'
    ],
    experienced: [
      "Have you worked on Azure Virtual Network?",
      "What is Azure Virtual Network?",
      "Why do you use Azure Virtual Network?",
      "How many years of experience do you have with VNets?",
      "How would you rate yourself in VNet out of 10?",
      "How many VNets are there in your project?",
      "How many VNets are you currently managing?",
      "Are you working individually or as part of a team?",
      "What's your team size and structure?",
      "Can you explain how you create a Virtual Network?",
      "What parameters are required to create a VNet?",
      "What security features do you use in a VNet?",
      "What is a Subscription? Why do we use it?",
      "How many subscriptions are you managing?",
      "What is a Resource Group?",
      "What is the hierarchy structure in Azure?",
      "What is a Subnet and why do we use it?",
      "How many subnets can you create in a VNet?",
      "Who provides the VNet configuration details in your project?",
      "Can you move a resource to another Resource Group?",
      "Can you move a resource to another Subscription?",
      "What are Activity Logs?",
      "How do you generate audit reports for resources?",
      "What is IAM or RBAC in Azure?",
      "How do you grant access to a user?",
      "What's the difference between Owner and Contributor roles?",
      "What are Tags in Azure?",
      "What is Address Space?",
      "Can you extend the address space of a VNet?"
    ]
  },

  3: {
    name: 'IP Address Full Details',
    fresher: [
      "What does IP stand for in networking?",
      "Why do we need an IP address in a network?",
      "Can two devices have the same IP address in a network?",
      "What is the difference between IPv4 and IPv6?",
      "What does an IP address look like? Give an example.",
      "What is the default IP address of a router?",
      "What is the loopback IP address and why is it used?",
      "What is DHCP and how is it related to IP addresses?",
      "How can you find the IP address of your system?",
      "What is the role of DNS in relation to IP addresses?"
    ],
    experienced: [
      "What is IP address?",
      "Type of IP?",
      "How many types of IP's based on location?",
      "What is Public IP?",
      "What is Private IP?",
      "Where we can use Private IP?",
      "What is Dynamic IP?",
      "How it will happen like dynamic assignment?",
      "How many types of class?",
      "Which class are you using in your project?",
      "How to calculate the IP address?",
      "What is address space?",
      "What is address prefix?",
      "What IP version are you using? Which series?",
      "How do you calculate IPs in a virtual network?",
      "10.0.0.0/16 – How many IPs?",
      "10.0.0.0/24 – How many IPs?",
      "/25, /26, /27, /28 – How many IPs?",
      "How to create 5 VNets? Which digit changes?",
      "What is a subnet? How do you create it? Max subnets in a VNet?",
      "How to extend address space in a VNet?"
    ]
  },

  4: {
    name: 'Azure Tenant',
    fresher: [
      "What is a tenant in Azure?",
      "Why do we need a tenant in cloud platforms like Azure?",
      "What is the default management group in a new Azure tenant?",
      "What is PowerShell in simple terms?",
      "Why is PowerShell used by system administrators?",
      "What are some common tools used to deploy resources in Azure?",
      "What is the purpose of using PowerShell with Azure?",
      "How can you log in to your Azure account using PowerShell?",
      "How do you open and run a PowerShell script?",
      "Can you name the tool you use to write and run PowerShell commands?"
    ],
    experienced: [
      "What is tenant?",
      "Why do you use tenant?",
      "Can you tell me what the default tenant management groups are?",
      "Which are the deployment tools do you know?"
    ]
  },

  5: {
    name: 'Azure PowerShell',
    fresher: [
      "What is Azure PowerShell?",
      "How is Azure PowerShell different from Windows PowerShell?",
      "How do you install Azure PowerShell module?",
      "What is the command to login to Azure using PowerShell?",
      "How do you list all resource groups in your subscription using PowerShell?",
      "How do you create a new resource group using Azure PowerShell?",
      "How do you deploy a virtual machine using Azure PowerShell?",
      "What is the command to get all VMs in a resource group?",
      "How do you update an existing resource using Azure PowerShell?",
      "How do you remove a resource group using PowerShell?",
      "What are some common cmdlets you have used in Azure PowerShell?",
      "How do you check your current Azure subscription in PowerShell?",
      "How do you switch subscriptions in Azure PowerShell?",
      "How do you get help for a specific Azure PowerShell cmdlet?",
      "What is the difference between Azure CLI and Azure PowerShell?"
    ],
    experienced: [
      "What is PowerShell?",
      "Which tools are you familiar with?",
      "How do you log in to an Azure account using PowerShell?",
      "How do you run a PowerShell script?",
      "Which tool are you using for PowerShell scripting?",
      "How do you create a Virtual Network using PowerShell?",
      "How do you list or know the resources in PowerShell?",
      "How do you create a resource using PowerShell?"
    ]
  },

  7: {
    name: 'Azure Bastion',
    fresher: [
      "Have you worked on Azure Bastion?",
      "What is Bastion in Azure?",
      "Why do we use Azure Bastion?",
      "How do you configure Azure Bastion?",
      "What is the subnet name required for Azure Bastion?",
      "What is the difference between Bastion and RDP or SSH methods?",
      "What is the purpose of Azure Bastion?",
      "How do you connect to a Virtual Machine using Azure Bastion?",
      "How many ways are there to log in to a Virtual Machine in Azure?",
      "How is Bastion different from RDP or SSH methods?",
      "What is the subnet name required for Azure Bastion?",
      "What is a subnet in the context of Azure networking?"
    ],
    experienced: [
      "Have you worked on Bastion?",
      "What is Bastion?",
      "How can you say it is secure?",
      "Why do we use Bastion?",
      "How do you configure Azure Bastion?",
      "Bastion in VNet A and VM in VNet B – can you connect?",
      "How many ways are there to login to a virtual machine in Azure?",
      "How do you configure Bastion using PowerShell?",
      "Why do you prefer Bastion?",
      "What are the required parameters to deploy Azure Bastion?",
      "How many tiers are available in Bastion?",
      "What is the Bastion subnet name and what is a subnet?",
      "What are the parameters required for Bastion host creation?",
      "Can you implement Bastion host using Terraform?",
      "How do you get the virtual network IP address using PowerShell?"
    ]
  },

  8: {
    name: 'Azure Firewall',
    fresher: [
      "What is the purpose of a firewall in cloud infrastructure?",
      "Why do companies use Azure Firewall?",
      "Can you name any basic rule types used in Azure Firewall?",
      "What is the difference between a firewall and an NSG in simple terms?",
      "Have you seen Azure Firewall on the portal? What options are available?",
      "What is the default subnet name required for deploying Azure Firewall?"
    ],
    experienced: [
      "Have you worked on the security side in Azure Cloud?",
      "What is Firewall?",
      "How many types of Azure Firewall are available?",
      "What are the capabilities of Premium Firewall?",
      "What are the required parameters to create Azure Firewall?",
      "How do you deploy Azure Premium Firewall?",
      "How do you create Firewall using PowerShell?",
      "Have you learned about other firewalls?",
      "What have you done so far with Azure Firewall?",
      "Differences Between NSG and Firewall?",
      "How many rule types are available in Firewall?",
      "What is a DNAT Rule?",
      "How to create a DNAT Rule?",
      "What do you provide to customer after DNAT setup?",
      "What is Application Rule?",
      "How to create Application Rules?",
      "What is Firewall Policy?",
      "What is Network Rule?",
      "Why do we use Network Rules?",
      "How to prevent others from modifying a production resource?",
      "How to prevent deletion of a resource?",
      "How do you change or migrate SKU?"
    ]
  },

  9: {
    name: 'Azure DDOS',
    fresher: [
      "What is DDOS?",
      "Why is DDOS protection important in cloud environments?",
      "What happens to your resources if a DDOS attack occurs?",
      "Does Azure provide any built-in protection against DDOS?",
      "What are the two tiers of DDOS protection available in Azure?",
      "How do you enable DDOS protection for a Virtual Network?",
      "What is the difference between Basic and Standard DDOS protection?",
      "How do you monitor DDOS attacks in Azure?",
      "What is the role of a DDOS Protection Plan in Azure?",
      "How do you create a DDOS Protection Plan in Azure?",

      "What are the basic differences between DDOS Basic and Standard tiers?"
    ],
    experienced: [
      "What is DDOS?",
      "How do you avoid a DDOS attack in Azure?",
      "Can you explain your network architecture in your project?",
      "What parameters are required for a DDOS Protection Plan in Azure?",
      "What is a DDOS Plan? How do you create it?",
      "How do you create a DDOS Protection Plan using PowerShell?",
      "How do you apply DDOS Plan to an existing VNet using PowerShell?",
      "How do you enable DDOS Protection during VNet creation via PowerShell?",
      "Can you explain DDOS deployment using Terraform?",
      "How do you create a DDOS plan for an existing resource (like VNet) in Terraform?",
      "Can you import existing DDOS resources into Terraform?"
    ]
  },

  10: {
    name: 'Azure Subnet',
    fresher: [
      "What is a subnet?",
      "How many types of subnets are there?",
      "What is a private subnet?",
      "What is a public subnet?",
      "What is the difference between a private subnet and a public subnet?",
      "Why do we need subnets in Azure Virtual Network?",
      "Can a VNet have multiple subnets?",
      "What is the default subnet name in Azure?",
      "How do you assign a subnet to a virtual machine?",
      "Can two subnets in the same VNet communicate with each other by default?"
    ],
    experienced: [
      "What is subnet?",
      "How many types of subnets?",
      "Have you worked on all these subnets?",
      "What is private subnet?",
      "What is public subnet?",
      "What is the difference between public and private subnet?",
      "Why do we need subnet in Azure Virtual Network?",
      "How do you assign a subnet to a virtual machine?",
      "Can two subnets in the same VNet communicate with each other by default?",
      "Have you worked on all types of subnets?",
      "What are the security components available in subnets? List them.",
      "How do you calculate IP ranges for subnets within a VNet?",
      "How do you create multiple subnets in VNet?",
      "What is the maximum number of subnets you can create in a VNet?"
    ]
  },

  11: {
    name: 'NAT Gateway',
    fresher: [
      "What is NAT Gateway in Azure?",
      "Why do we need NAT Gateway?",
      "What is the difference between NAT Gateway and Load Balancer?",
      "How does NAT Gateway help with outbound connectivity?"
    ],
    experienced: [
      "Have you worked on Azure cloud security role side?",
      "What is NAT Gateway?",
      "Why do you use NAT Gateway?",
      "If you don't use NAT Gateway, can VMs connect to internet?",
      "Can I use NAT Gateway for inbound?",
      "Can I use NAT Gateway at NIC level?",
      "How does NAT Gateway work?",
      "How do you create NAT Gateway using portal?",
      "How do you associate the NAT Gateway to the subnet?",
      "How do you disassociate the NAT Gateway from the subnet?",
      "What are the required parameters for NAT Gateway?",
      "How do you associate NAT Gateway to subnet using PowerShell?",
      "What command verifies NAT Gateway association?",
      "How do you disassociate NAT Gateway using PowerShell?",
      "How do you create NAT Gateway in Terraform?",
      "How do you associate existing NAT Gateway to existing subnet in Terraform?",
      "How do you create and associate NAT Gateway at same time in Terraform?",
      "How do you disassociate NAT Gateway in Terraform?"
    ]
  },

  12: {
    name: 'NSG',
    fresher: [
      "What is NSG in Azure?",
      "What is ASG in Azure?",
      "Why do we use security groups?",
      "What is the difference between NSG and ASG?"
    ],
    experienced: [
      "Have you worked on NSG? What is NSG?",
      "Why do we use NSG?",
      "What parameters are needed for NSG?",
      "How do you create NSG in Azure portal?",
      "How do you associate NSG to subnet in portal?",
      "At what levels can NSG be associated?",
      "What are the default rules in NSG?",
      "What are effective rules in NSG?",
      "How do you create NSG rules in portal?",
      "How do you block outbound internet in NSG?",
      "What are the properties of NSG?",
      "What have you done so far in NSG?",
      "What is the priority range in NSG?",
      "Difference between NSG and Firewall?",
      "If UDR and NSG both applied, what is behavior?",
      "NSG at subnet and NIC – what is behavior?",
      "What are common port numbers used?"
    ]
  },

  13: {
    name: 'ASG (Application Security Group)',
    fresher: [
      "What is ASG (Application Security Group)",
      "Why do we use ASG (Application Security Group)"
    ],
    experienced: [
      "What is ASG (Application Security Group)?",
      "Why do we use ASG?",
      "How does ASG differ from NSG?",
      "Can ASG be applied to a subnet?",
      "Can ASG be used across multiple VNets?",
      "What are the benefits of ASG in dynamic environments?",
      "Can ASGs be associated with NSG rules?",
      "How do you create ASG in Azure Portal?",
      "How do you create ASG using PowerShell?",
      "How do you create ASG using Terraform?",
      "How do you attach ASG to NIC?",
      "How do you associate ASG in NSG rules?",
      "Can ASGs work with Azure Firewall?",
      "What are the limitations of ASG?",
      "How would you troubleshoot ASG connectivity issues?",
      "Explain a scenario where ASG is better than NSG.",
      "What is a Service Tag?"
    ]
  },

  14: {
    name: 'Route Table',
    fresher: [
      "What is a Route Table in Azure?",
      "Why do we need custom routes?",
      "What is the difference between system routes and user-defined routes?"
    ],
    experienced: [
      "What is Route Table?",
      "How do you create Route Table?",
      "What can a Route Table contain?",
      "How do you create UDR and associate it to subnet?",
      "When do you use Route Table?",
      "How do you route subnet traffic to internet via firewall?",
      "How do you route subnet traffic to on-prem via firewall?",
      "How do you route subnet traffic to Azure services via firewall?",
      "How many types of Next Hops are available?",
      "What are Next Hops?"
    ]
  },

  15: {
    name: 'Subnet Delegation',
    fresher: [
      'What is the subnet delegation'
    ],
    experienced: [
      "What is Subnet Delegation in Azure?",
      "Why do we use Subnet Delegation?",
      "How do you configure subnet delegation?",
      "Which services require subnet delegation?",
      "Can a subnet be delegated to more than one service?",
      "What happens if delegation is not done properly?"
    ]
  },

  16: {
    name: 'Service End Points',
    fresher: [
      "What is a service endpoint and what does it do?",
      "For what services can you enable service endpoints?",
      "Can multiple service endpoints be enabled?",
      "What is a private endpoint?",
      "Why do we use private endpoints?",
      "What is the difference between service endpoint and private endpoint?"
    ],
    experienced: [
      "What is Service Endpoint?",
      "For which services can Service Endpoint be enabled?",
      "For which services did you enable Service Endpoint?",
      "How do you enable Service Endpoint?",
      "Can we enable multiple Service Endpoints?",
      "What are the point names for PaaS services?",
      "How do you enable Service Endpoint using PowerShell?",
      "How do you enable Service Endpoint using Terraform?",
      "When do you use Service Endpoint?"
    ]
  },

  17: {
    name: 'Private End Points',
    fresher: [
      "What is a Private Endpoint in Azure?",
      "Why do we use Private Endpoints?",
      "How is a Private Endpoint different from a Service Endpoint?",
      "Which Azure services support Private Endpoints?",
      "What is the benefit of using Private Endpoints for security?",
      "How do you connect to a resource using a Private Endpoint?",
      "What is a Private Link?"
    ],
    experienced: [
      "What is Private Endpoint?",
      "What does Private Endpoint do when created?",
      "Why do we use Private Endpoint?",
      "For which services did you create Private Endpoint?",
      "Difference between Service Endpoint and Private Endpoint?",
      "How do you create Private Endpoint for Web App?",
      "What resources are created along with Private Endpoint?",
      "Why does Web App show 403 error after Private Endpoint?",
      "How do you implement Private Endpoint?"
    ]
  },

  18: {
    name: 'VNet Peering',
    fresher: [
      "What is VNet Peering and why do we use it?",
      "What are the types of VNet peering?",
      "What is local peering? Why is it used?",
      "What is global peering? Why is it used?"
    ],
    experienced: [
      "What is VNet Peering?",
      "Why do we use VNet Peering?",
      "When do you need VNet Peering?",
      "How many types of VNet Peering?",
      "What is Local Peering?",
      "What is Global Peering?",
      "How do you create VNet Peering in Azure Portal?",
      "What options do you enable while creating VNet Peering?"
    ]
  },

  19: {
    name: 'Point to Site',
    fresher: [
      "What is Point-to-Site (P2S) VPN in Azure?",
      "When is Point-to-Site preferred over Site-to-Site?",
      "What protocol does P2S use?",
      "How are P2S VPN clients authenticated?",
      "How many authentication methods are available in P2S?",
      "How many tunnels are supported in P2S?"
    ],
    experienced: [
      "What are the methods available to connect to Azure network from outside?",
      "What is Point-to-Site connection?",
      "When do you prefer Point-to-Site?",
      "How do you configure Point-to-Site?",
      "What protocol does P2S use?",
      "How are P2S VPN clients authenticated?",
      "How many authentication methods are available in P2S?",
      "How many tunnels are available in P2S?",
      "Have you experience to deal with customers?",
      "How do you export certificates (root and child)?"
    ]
  },

  6: {
    name: 'Terraform',
    fresher: [
      "What is a terraform in Azure?",
      "Why do we need a tenant in cloud platforms like Azure?",
      "What is the default management group in a new Azure tenant?",
      "What is PowerShell in simple terms?",
      "Why is PowerShell used by system administrators?",
      "What are some common tools used to deploy resources in Azure?",
      "What is the purpose of using PowerShell with Azure?",
      "How can you log in to your Azure account using PowerShell?",
      "How do you open and run a PowerShell script?",
      "Can you name the tool you use to write and run PowerShell commands?"
    ],
    experienced: [
      "Do you know Terraform?",
      "What is Terraform?",
      "Why do you use Terraform?",
      "What are the features of Terraform?",
      "Difference between Terraform and PowerShell?",
      "What is the language used in Terraform?",
      "How do you manage Terraform in your project?",
      "What are the Terraform configuration files you usually create?",
      "What is used the blob for Terraform?",
      "What is a state file?",
      "How many types of state files?",
      "If I create a resource using Terraform in my laptop, where will the state file be stored?",
      "How do you store the state file in a storage account?",
      "How do you deploy Azure resources using Terraform?",
      "What is your AKS version?",
      "Which Terraform version are you using?",
      "What is your Azure provider (ARM) version?",
      "How does Terraform get authentication to Azure Cloud?",
      "What is a variable file in Terraform?",
      "Why do we use a variable file?",
      "What is terraform.tfvars file and why do we use it?",
      "What are Terraform variable types?",
      "What is provider.tf and why is it used?",
      "What are the Terraform commands?"
    ]
  },

  20: {
    name: 'ExpressRoute',
    fresher: [
      "What is ExpressRoute in Azure?",
      "Why do companies use ExpressRoute?",
      "What is the difference between ExpressRoute and VPN?",
      "What are the benefits of using ExpressRoute?",
      "Is ExpressRoute suitable for small organizations?"
    ],
    experienced: [
      "What is ExpressRoute?",
      "Why do we use ExpressRoute?",
      "When do you prefer ExpressRoute?",
      "How is ExpressRoute different from VPN?",
      "What are the benefits of ExpressRoute?",
      "What connectivity models are available in ExpressRoute?",
      "What peering types are available in ExpressRoute?",
      "What is ExpressRoute Private Peering?",
      "What is ExpressRoute Microsoft Peering?",
      "What is ExpressRoute Circuit?",
      "What bandwidth options are available in ExpressRoute?",
      "How do you create ExpressRoute?",
      "How do you connect ExpressRoute to Virtual Network?",
      "What is ExpressRoute Gateway?",
      "Difference between ExpressRoute and Site-to-Site VPN?",
      "Does ExpressRoute support encryption?",
      "What is ExpressRoute Global Reach?",
      "What are the use cases of ExpressRoute?",
      "Is ExpressRoute highly available?",
      "Is ExpressRoute suitable for small organizations?"
    ]
  }


};

export default questionsDatabase;
