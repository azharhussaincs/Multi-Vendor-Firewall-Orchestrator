export interface PolicyRule {
  source: string;
  destination: string;
  service: string;
  action: "allow" | "deny";
  name: string;
}

export const translateToCisco = (rule: PolicyRule): string => {
  const { source, destination, service, action } = rule;
  const ciscoAction = action === "allow" ? "permit" : "deny";
  return `access-list OUTSIDE_IN extended ${ciscoAction} tcp ${source} 255.255.255.255 ${destination} 255.255.255.255 eq ${service}`;
};

export const translateToPaloAlto = (rule: PolicyRule): string => {
  const { source, destination, service, action, name } = rule;
  return `set device-group DG1 post-rulebase security rules "${name}" from any to any source ${source} destination ${destination} service ${service} application any action ${action} log-end yes`;
};

export const translateToFortinet = (rule: PolicyRule): string => {
  const { source, destination, service, action, name } = rule;
  const fortinetAction = action === "allow" ? "accept" : "deny";
  return `
config firewall policy
    edit 0
        set name "${name}"
        set srcintf "any"
        set dstintf "any"
        set srcaddr "${source}"
        set dstaddr "${destination}"
        set action ${fortinetAction}
        set schedule "always"
        set service "${service}"
        set logtraffic all
    next
end`;
};

export const getTranslation = (vendor: string, rule: PolicyRule) => {
  switch (vendor.toUpperCase()) {
    case "CISCO":
      return translateToCisco(rule);
    case "PALO_ALTO":
      return translateToPaloAlto(rule);
    case "FORTINET":
      return translateToFortinet(rule);
    default:
      return "Vendor not supported";
  }
};
