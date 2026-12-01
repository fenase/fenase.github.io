using BigExcelCreator.ClassAttributes;

public class Employee
{
    [ExcelIgnore]
    [ExcelColumnName("Internal code")]
    public string InternalCode { get; set; } = string.Empty;
}
