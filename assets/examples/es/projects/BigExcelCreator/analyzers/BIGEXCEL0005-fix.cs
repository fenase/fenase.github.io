using BigExcelCreator.ClassAttributes;

public class Employee
{
    [ExcelIgnore]
    public string InternalCode { get; set; } = string.Empty;
}
