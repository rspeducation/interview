const iaasQuestions = {
  1: {
    name: "Azure IAAS – Virtual Machines",
    fresher: [
      "What is Azure Virtual Machine?",
      "Why do we use Azure Virtual Machine?",
      "What are the service models available in Azure?",
      "What is IAAS?",
      "What is PAAS?",
      "What is SAAS?",
      "What are the differences between IAAS and PAAS?"
    ],
    experienced: [
      "What is Azure Virtual Machine?",
      "Why do we use Azure Virtual Machine?",
      "What are the service models available in Azure?",
      "What is IAAS?",
      "What is PAAS?",
      "What is SAAS?",
      "What are the differences between IAAS and PAAS?",
      "Why do we use Azure VM?",
      "How do you create a VM in Azure Portal?",
      "What are the parameters needed to create Azure VM?",
      "Who will provide VM creation details?",
      "Which OS are you familiar with?",
      "How do you come to know the requirement?",
      "How many VMs are there in your project?",
      "What are tags and why do we use them?"
    ]
  },

  2: {
    name: "Azure Activities",
    fresher: [
      "What are activity logs and why do we use them?"
    ],
    experienced: [
      "What are activity logs and why do we use them?",
      "What is IAM and why do we use it?",
      "How many servers are you maintaining?",
      "Which OS are you familiar with?",
      "What image flavors have you worked on?",
      "Which deployment tools do you use to create Azure resources?"
    ]
  },

  3: {
    name: "Azure VM Disk Operations",
    fresher: [
      "What is disk and why do we use it?",
      "How many types of disks are available?",
      "What is the difference between OS disk and data disk?"
    ],
    experienced: [
      "What is disk and why do we use it?",
      "How many types of disks are available?",
      "What is the difference between OS disk and data disk?",
      "What is the difference between HDD disk and SSD disk?",
      "How do you provision a disk to a VM?",
      "How do you resize a data disk?",
      "What is the minimum and maximum size of data disk?",
      "What is the minimum and maximum size of OS disk?",
      "How many maximum data disks can be attached to a VM?"
    ]
  },

  4: {
    name: "VM Management",
    fresher: [
      "How do you start, stop, and restart Azure VM?",
      "What is the difference between Stop and Deallocate?"
    ],
    experienced: [
      "How do you start, stop, and restart Azure VM?",
      "What is the difference between Stop and Deallocate?",
      "How do you connect to a VM?",
      "How many ways are available to connect to a VM?",
      "How do you install OS and deploy applications in a VM?",
      "How do you set up time zone in a VM?",
      "How do you grant access to a VM?",
      "How do you restrict VM access using NSG?",
      "How do you create a rule in NSG?",
      "What are public inbound ports in Azure?",
      "How do you change VM IP from dynamic to static?",
      "What is IP forwarding?",
      "What is managed identity?",
      "How many types of managed identities are available?",
      "What is the difference between system assigned and user assigned identity?",
      "What is vertical scaling?",
      "What is horizontal scaling?",
      "How do you resize a VM?",
      "How do you enable auto shutdown of VM?",
      "How do you reset VM password and RDP?",
      "How many availability options are available in VM?"
    ]
  },

  5: {
    name: "Availability Set Configuration",
    fresher: [
      "What is Availability Set?",
      "Why do we use Availability Set?"
    ],
    experienced: [
      "What is Availability Set?",
      "Why do we use Availability Set?",
      "What is the SLA of Availability Set?",
      "What is fault domain?",
      "What is update domain?",
      "What are the minimum and maximum fault domains and update domains?",
      "What is proximity placement group?",
      "What are the uses of proximity placement group?",
      "How do you create proximity placement group?",
      "How do you create Availability Set?",
      "Can we add an existing VM to Availability Set?"
    ]
  },

  6: {
    name: "Azure VMSS",
    fresher: [
      "What is VMSS?",
      "Why do we use VMSS?"
    ],
    experienced: [
      "What is VMSS?",
      "Why do we use VMSS?",
      "What is the SLA of VMSS?",
      "How many VMSS are you managing?",
      "How do you configure VMSS?",
      "Explain scale out and scale in?",
      "What are the differences between Availability Set and VMSS?",
      "What are orchestration modes in VMSS?",
      "What security types are available in VMSS?",
      "Which image do you use for VMSS?",
      "What is image?"
    ]
  },

  7: {
    name: "Application Gateway",
    fresher: [
      "What is Application Gateway?",
      "Why do we use Application Gateway?"
    ],
    experienced: [
      "What is Application Gateway?",
      "Why do we use Application Gateway?",
      "What is the difference between Azure Load Balancer and Application Gateway?",
      "How do you configure Application Gateway?",
      "What are the parameters required to create Application Gateway?",
      "What are the SKU tiers of Application Gateway?",
      "How do you create routing rules in Application Gateway?",
      "How do you add backend servers in Application Gateway?",
      "What backend servers are supported in Application Gateway?",
      "What is listener in Application Gateway?",
      "How do you upload SSL certificate in Application Gateway?"
    ]
  },

  8: {
    name: "Standard Load Balancer",
    fresher: [
      "What is Azure Standard Load Balancer?",
      "Why do we use Standard Load Balancer?"
    ],
    experienced: [
      "What is Azure Standard Load Balancer?",
      "Why do we use Standard Load Balancer?",
      "How many types of load balancers are available in Azure?",
      "What are regional and global load balancers?",
      "How do you create Standard Load Balancer?",
      "What are the parameters required to create Standard Load Balancer?",
      "What is health probe?",
      "What backend services are supported by Standard Load Balancer?",
      "How do you add load balancing rule?",
      "How do you add backend pool in Load Balancer?"
    ]
  },

  9: {
    name: "Traffic Manager",
    fresher: [
      "What is Traffic Manager?",
      "Why do we use Traffic Manager?"
    ],
    experienced: [
      "What is Traffic Manager?",
      "Why do we use Traffic Manager?",
      "How do you create Traffic Manager?",
      "What endpoint types are supported in Traffic Manager?",
      "What challenges have you faced in Traffic Manager?",
      "What features are not supported in Traffic Manager?",
      "What are routing methods in Traffic Manager?",
      "What is session affinity?",
      "What is SSL offloading?"
    ]
  }
};

export default iaasQuestions;
