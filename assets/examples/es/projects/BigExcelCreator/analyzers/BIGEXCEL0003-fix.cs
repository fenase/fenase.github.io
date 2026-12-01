using BigExcelCreator.ClassAttributes;

public class Company
{
    [ExcelColumnName("Company name")] public string Name { get; set; } = string.Empty;
    [ExcelColumnName("Address")] public string Address { get; set; } = string.Empty;
}
