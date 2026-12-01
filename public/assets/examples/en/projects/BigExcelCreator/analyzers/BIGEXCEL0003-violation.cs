using BigExcelCreator.ClassAttributes;

public class Company
{
    [ExcelColumnName("Information")] public string Name { get; set; } = string.Empty;
    [ExcelColumnName("Information")] public string Address { get; set; } = string.Empty;
}
